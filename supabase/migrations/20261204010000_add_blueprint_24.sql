-- Blueprint 24 (coming soon) and Acquisition Pack placement
insert into public.products (id, kind, slug, title, status, sort) values
  ('24', 'blueprint', 'car-dealer-license-auction-access', 'Car Dealer License & Auction Access Blueprint', 'soon', 24)
on conflict (id) do nothing;
update public.products set includes = '{02,10,11,12,13,14,21,22,23,24}' where id = 'acquisition';
