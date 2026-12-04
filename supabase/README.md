# Supabase backend: library, downloads and waitlist

Project: **Ayo General's Project** (`btjgynydrhjcvamctbft`, us-east-1)

```
supabase/
├── migrations/20261202000000_academy_core.sql   ← schema (already applied)
└── functions/
    ├── download/        ← signed-in buyer → 2-minute download link (deployed)
    └── stripe-webhook/  ← paid checkout → purchase row (deployed, waiting for Stripe keys)
```

## How it works

| Piece | What it does |
|---|---|
| `products` | Every blueprint (01–24), the 3 packs and The General's Vault. Public, read-only. |
| `purchases` | One row per paid checkout. Written only by `stripe-webhook` (or by you). Buyers can read only their own rows. |
| `waitlist` | "Notify me" emails from the site. Anyone can add; only you can read (Table Editor). |
| `download_events` | A log of every download. Private. |
| `my_library()` | What the signed-in buyer owns: direct buys + pack contents + everything for Vault members. |
| Storage `blueprints` | **Private** bucket for the PDFs. Files are only handed out as 2-minute signed links after the ownership check. |

Buyers sign in on `library.html` with a one-time email link (no password). A purchase is matched to their account by email, so it doesn't matter whether they pay first or sign in first.

---

## One-time setup (≈5 minutes)

### 1. Upload the blueprint PDFs
Supabase Dashboard → **Storage → blueprints** → create a folder per blueprint and upload (exact file names):

| Folder | File |
|---|---|
| `06` | `AFA-06-Business-Credit-Funding-Blueprint.pdf` |
| `10` | `AFA-10-Car-Rental-Business-Blueprint.pdf` |

> The PDF is **not** in this GitHub repo on purpose. The repo is public; the bucket is private.

### 2. Tell Supabase where the website lives
Dashboard → **Authentication → URL Configuration**
- **Site URL:** `https://ayogenerall.github.io/AYOFrequencyAcademy-website/` (or your custom domain)
- **Redirect URLs:** add `https://ayogenerall.github.io/AYOFrequencyAcademy-website/library.html`
  (and `http://localhost:8000/library.html` if you test locally)

### 3. (Recommended) Email sending
Supabase's built-in email is limited to a few messages per hour. Before launch, add your own SMTP
(Resend, Postmark, SendGrid…) under **Authentication → Emails → SMTP Settings**, and brand the
**Magic Link** template ("Your Ayo Frequency Academy library link").

---

## Connecting Stripe (when you're ready)

1. **Stripe → Product catalog**: create *Business Credit & Funding Blueprint* with a one-time price.
2. **Stripe → Payment Links**: create a link for that price.
   - *After payment* → **Don't show confirmation page** → redirect to
     `https://ayogenerall.github.io/AYOFrequencyAcademy-website/library.html?purchased=06`
     (use `purchased=10` on the Car Rental link)
3. Paste the link and price into `js/config.js`:
   ```js
   "06": { url: "https://buy.stripe.com/xxxx", price: "47" },
   "10": { url: "https://buy.stripe.com/yyyy", price: "47" },
   ```
   The site adds `?client_reference_id=06` automatically, so the webhook knows what was bought.
4. **Stripe → Developers → Webhooks → Add endpoint**
   - URL: `https://btjgynydrhjcvamctbft.supabase.co/functions/v1/stripe-webhook`
   - Events: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `charge.refunded`
5. **Supabase → Edge Functions → Secrets**, add:
   - `STRIPE_SECRET_KEY` = `sk_live_…`
   - `STRIPE_WEBHOOK_SECRET` = `whsec_…` (from step 4)
   - `SITE_URL` = `https://ayogenerall.github.io/AYOFrequencyAcademy-website` (buyers then get their library link by email automatically)
6. Optional: in Table Editor → `products`, fill `price_cents`, `stripe_price_id`, `stripe_payment_link` for row `06` and set it for packs / Vault when they open.

Test with Stripe **test mode** keys first (card `4242 4242 4242 4242`), then swap to live keys.

---

## Everyday admin

**Give someone a blueprint (gift, giveaway, manual sale)**, SQL Editor:
```sql
insert into public.purchases (email, product_id, source) values ('buyer@email.com', '06', 'comp');
```
Use `'capital'` for the Capital Pack or `'vault'` for The General's Vault.

**Release a new blueprint**: upload `NN/your-file.pdf` to the bucket, then
```sql
update public.products set status = 'live', file_path = 'NN/your-file.pdf', file_name = 'your-file.pdf' where id = 'NN';
```

**Who's waiting?** Table Editor → `waitlist`. **Who bought?** Table Editor → `purchases`.

**Never** paste the `service_role` key into the website. The publishable key in `js/config.js` is the only key the site needs.
