-- =====================================================================
-- AYO FREQUENCY ACADEMY — core schema
-- Products, purchases, waitlist, download log, private blueprint storage.
-- Purchases are written ONLY by the stripe-webhook Edge Function (or by
-- you, manually, in the dashboard). Buyers can only read their own.
-- =====================================================================

create schema if not exists private;

-- ---------------------------------------------------------------------
-- PRODUCTS — every blueprint, bundle and the Vault membership
-- ---------------------------------------------------------------------
create table public.products (
  id                  text primary key,          -- '06', 'capital', 'vault'
  kind                text not null check (kind in ('blueprint', 'bundle', 'membership')),
  slug                text not null unique,
  title               text not null,
  status              text not null default 'soon' check (status in ('live', 'soon')),
  price_cents         integer check (price_cents >= 0),
  currency            text not null default 'usd',
  stripe_price_id     text unique,               -- price_... (set when Stripe is connected)
  stripe_payment_link text,                      -- https://buy.stripe.com/...
  file_path           text,                      -- path inside the private "blueprints" bucket
  file_name           text,                      -- filename the buyer's download is saved as
  includes            text[] not null default '{}', -- bundles: blueprint ids
  sort                integer not null default 0,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);
alter table public.products enable row level security;
create policy "Products are readable by everyone"
  on public.products for select to anon, authenticated using (true);

-- ---------------------------------------------------------------------
-- PURCHASES — one row per paid checkout (or manual / comp grant)
-- ---------------------------------------------------------------------
create table public.purchases (
  id                    uuid primary key default gen_random_uuid(),
  email                 text not null check (email = lower(email)),
  user_id               uuid references auth.users (id) on delete set null,
  product_id            text not null references public.products (id),
  source                text not null default 'stripe' check (source in ('stripe', 'manual', 'comp')),
  status                text not null default 'paid' check (status in ('paid', 'refunded')),
  amount_cents          integer,
  currency              text,
  stripe_session_id     text unique,
  stripe_payment_intent text,
  created_at            timestamptz not null default now()
);
create index purchases_email_idx on public.purchases (email);
create index purchases_user_idx on public.purchases (user_id);
create index purchases_product_idx on public.purchases (product_id);
create index purchases_pi_idx on public.purchases (stripe_payment_intent);
alter table public.purchases enable row level security;
create policy "Buyers can read their own purchases"
  on public.purchases for select to authenticated
  using (user_id = (select auth.uid()));

-- ---------------------------------------------------------------------
-- WAITLIST — "Notify me" / "Join the waitlist" from the website
-- ---------------------------------------------------------------------
create table public.waitlist (
  id          bigint generated always as identity primary key,
  email       text not null check (length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  product_id  text references public.products (id) on delete set null,
  source      text not null default 'website' check (length(source) <= 60),
  created_at  timestamptz not null default now(),
  unique nulls not distinct (email, product_id)
);
create index waitlist_product_idx on public.waitlist (product_id);
alter table public.waitlist enable row level security;
create policy "Anyone can join the waitlist"
  on public.waitlist for insert to anon, authenticated
  with check (email = lower(email));

-- ---------------------------------------------------------------------
-- DOWNLOAD EVENTS — written by the download Edge Function only
-- ---------------------------------------------------------------------
create table public.download_events (
  id          bigint generated always as identity primary key,
  user_id     uuid references auth.users (id) on delete set null,
  product_id  text references public.products (id) on delete set null,
  created_at  timestamptz not null default now()
);
create index download_events_user_idx on public.download_events (user_id);
create index download_events_product_idx on public.download_events (product_id);
alter table public.download_events enable row level security;
-- no policies: only the service role (Edge Functions) can read or write

-- ---------------------------------------------------------------------
-- LINK purchases <-> accounts by email (buyers often pay before signing in)
-- ---------------------------------------------------------------------
create or replace function private.link_purchase_to_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.user_id is null then
    select u.id into new.user_id from auth.users u where lower(u.email) = new.email limit 1;
  end if;
  return new;
end $$;

create trigger purchases_link_user
  before insert on public.purchases
  for each row execute function private.link_purchase_to_user();

create or replace function private.link_user_to_purchases()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  update public.purchases set user_id = new.id
   where email = lower(new.email) and user_id is null;
  return new;
end $$;

create trigger on_auth_user_created_link_purchases
  after insert on auth.users
  for each row execute function private.link_user_to_purchases();

-- ---------------------------------------------------------------------
-- MY LIBRARY — blueprint ids the signed-in buyer owns
-- (direct purchases + bundle contents + everything for Vault members)
-- ---------------------------------------------------------------------
create or replace function public.my_library()
returns table (product_id text)
language sql stable security invoker set search_path = '' as $$
  with mine as (
    select p.product_id
      from public.purchases p
     where p.user_id = (select auth.uid()) and p.status = 'paid'
  )
  select distinct x.product_id from (
    select pr.id as product_id
      from mine m join public.products pr on pr.id = m.product_id
     where pr.kind = 'blueprint'
    union
    select unnest(pr.includes)
      from mine m join public.products pr on pr.id = m.product_id
     where pr.kind = 'bundle'
    union
    select b.id
      from public.products b
     where b.kind = 'blueprint'
       and exists (select 1 from mine m join public.products pr on pr.id = m.product_id
                    where pr.kind = 'membership')
  ) x;
$$;
revoke execute on function public.my_library() from anon;
grant execute on function public.my_library() to authenticated;

-- keep updated_at fresh
create or replace function private.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
create trigger products_touch before update on public.products
  for each row execute function private.touch_updated_at();

-- ---------------------------------------------------------------------
-- PRIVATE STORAGE for the blueprint PDFs (no public access, no policies:
-- files are only handed out as short-lived signed links by the
-- download Edge Function after it checks ownership)
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('blueprints', 'blueprints', false, 104857600, array['application/pdf'])
on conflict (id) do nothing;

-- ---------------------------------------------------------------------
-- SEED — the 16 blueprints, 3 packs and the General's Vault
-- (prices stay null until you set them with Stripe)
-- ---------------------------------------------------------------------
insert into public.products (id, kind, slug, title, status, sort, file_path, file_name) values
  ('01', 'blueprint', 'medical-courier',          'Medical Courier Blueprint',             'soon',  1, null, null),
  ('02', 'blueprint', 'real-estate-wholesale',    'Real Estate Wholesale Blueprint',       'soon',  2, null, null),
  ('03', 'blueprint', 'lawn-landscaping',         'Lawn & Landscaping Blueprint',          'soon',  3, null, null),
  ('04', 'blueprint', 'shared-postcard-playbook', 'The Shared Postcard Playbook',          'soon',  4, null, null),
  ('05', 'blueprint', 'personal-credit',          'Personal Credit Blueprint',             'soon',  5, null, null),
  ('06', 'blueprint', 'business-credit',          'Business Credit & Funding Blueprint',   'live',  6,
        '06/AFA-06-Business-Credit-Funding-Blueprint.pdf', 'AFA-06-Business-Credit-Funding-Blueprint.pdf'),
  ('07', 'blueprint', 'living-trust',             'Living Trust Blueprint',                'soon',  7, null, null),
  ('08', 'blueprint', 'family-first-wealth',      'Family First Wealth Building Blueprint','soon',  8, null, null),
  ('09', 'blueprint', 'clothes-reselling',        'Clothes Reselling Blueprint',           'soon',  9, null, null),
  ('10', 'blueprint', 'car-rental',               'Car Rental Blueprint',                  'soon', 10, null, null),
  ('11', 'blueprint', 'self-storage',             'Self Storage Blueprint',                'soon', 11, null, null),
  ('12', 'blueprint', 'print-shop',               'Print Shop Blueprint',                  'soon', 12, null, null),
  ('13', 'blueprint', 'smoke-shop',               'Smoke Shop Blueprint',                  'soon', 13, null, null),
  ('14', 'blueprint', 'dispensary',               'Dispensary Blueprint',                  'soon', 14, null, null),
  ('15', 'blueprint', 'amazon-fba',               'Amazon FBA Blueprint',                  'soon', 15, null, null),
  ('16', 'blueprint', 'tufting',                  'Tufting Blueprint',                     'soon', 16, null, null);

insert into public.products (id, kind, slug, title, status, sort, includes) values
  ('builder',     'bundle',     'builder-pack',     'Builder Pack',                           'soon', 101, '{01,03,04,09,15,16}'),
  ('capital',     'bundle',     'capital-pack',     'Capital Pack',                           'soon', 102, '{05,06,07,08}'),
  ('acquisition', 'bundle',     'acquisition-pack', 'Acquisition Pack',                       'soon', 103, '{02,10,11,12,13,14}'),
  ('vault',       'membership', 'generals-vault',   'The General''s Vault — Complete Frequency','soon', 104, '{}');
