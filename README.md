# Ayo Frequency Academy

> Knowledge is the new currency. You are not buying an ebook — you are acquiring a blueprint.

This is the static website for **Ayo Frequency Academy** by Ayo General. It's plain HTML, CSS and JavaScript with no build step, so it deploys as-is to GitHub Pages, Netlify, Vercel or Cloudflare Pages.

---

## Folder structure

```
.
├── index.html            ← the site
├── business-credit-blueprint.html ← product page for blueprint 06 (previews, buy, FAQ)
├── car-rental-blueprint.html ← product page for blueprint 10 (previews, buy, FAQ)
├── library.html          ← "My Library": email sign-in + downloads
├── 404.html              ← "Wrong frequency" page
├── css/styles.css        ← all styling (design tokens at the top)
├── js/config.js          ← ✏️ checkout links, prices, socials, waitlist
├── js/blueprints.js      ← ✏️ the 24 blueprints + bundles (titles, copy, order)
├── js/main.js            ← interactions (filters, modal, search, menu)
├── js/academy.js         ← checkout links + waitlist (Supabase)
├── js/page.js            ← product page + library chrome
├── js/library.js         ← sign-in, owned blueprints, downloads
├── js/vendor/            ← supabase-js (self-hosted, no CDN)
├── css/pages.css         ← product page + library styles
├── assets/previews/NN/   ← sample pages shown on each product page
├── supabase/             ← database schema + Edge Functions (see supabase/README.md)
├── assets/               ← logos, crest, blueprint artwork 01–24, icons
├── site.webmanifest      ← app icon / install metadata
├── robots.txt
├── .nojekyll             ← tells GitHub Pages to serve files untouched
└── .github/workflows/pages.yml  ← auto-deploy to GitHub Pages on push
```

---

## Selling blueprints (Supabase + Stripe)

Blueprints 06 (Business Credit & Funding) and 10 (Car Rental) are wired end to end:
**product page → Stripe Payment Link → `stripe-webhook` records the purchase → buyer signs in on `library.html` → private PDF download.**
The PDF itself lives in a private Supabase bucket, not in this repo.
Until a Stripe link is added, every buy button turns into a waitlist that saves emails to Supabase.
Full setup and Stripe steps: **[supabase/README.md](supabase/README.md)**.

## Go-live checklist (edit `js/config.js` only)

1. **Checkout links**: paste each blueprint's payment link (Stripe Payment Link, Gumroad, Lemon Squeezy, Stan, etc.) into `checkout["01"].url` … `checkout["24"].url`.
2. **Prices**: set `price: "47"` (shows as `$47`). Leave it as `""` to hide the price.
3. **Bundles / Vault**: fill in `bundles.builder`, `capital`, `acquisition` and `vault`.
4. **Waitlist**: set `formEndpoint` (for example a free [Formspree](https://formspree.io) form URL) **or** `contactEmail`.
   - If neither is set, any blueprint without a checkout link shows "Checkout is opening soon" instead of a dead button.
5. **Socials**: add Instagram / YouTube / TikTok / X / Discord URLs. They show in the footer automatically.

Until a URL is added, each **Get Blueprint** button falls back to the waitlist, so no button on the site is ever broken.

### Adding or editing a blueprint
Edit `js/blueprints.js`. Each entry has its number, title, path (`cat`), tag, artwork path, short line, description and a "What's inside" list.
- `titled: true`: the artwork already has the title printed on it, so the site won't add a second title on top.
- `status: "soon"`: shows a *Coming Soon* badge and a *Get notified* action.

### Shareable blueprint links
Every blueprint and bundle has its own link that opens its dossier directly:
- `yoursite.com/#blueprint-10` → Car Rental Blueprint
- `yoursite.com/#bundle-vault` → The General's Vault

---

## Deploy to GitHub Pages

```bash
cd ayo-frequency-academy
git init
git add .
git commit -m "Launch Ayo Frequency Academy"
git branch -M main
git remote add origin https://github.com/<your-username>/ayo-frequency-academy.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions.**
The included workflow publishes the site on every push to `main`. Your link will be
`https://<your-username>.github.io/ayo-frequency-academy/`.

> Alternative: set Source to **Deploy from a branch → main → / (root)**. You can then delete `.github/`.

### Custom domain (e.g. `ayofrequency.com`)
1. Add a file named `CNAME` at the repo root containing just your domain.
2. At your DNS provider, point the domain to GitHub Pages ([GitHub's guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)).
3. In Settings → Pages, tick **Enforce HTTPS**.
4. Once the domain is live, change `og:image` in `index.html` to the full URL (`https://yourdomain.com/assets/og-image.jpg`) so link previews show the crest everywhere.

### Preview locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

---

## Artwork notes
- Covers **05–16** look like crops from a mockup screenshot: some titles are cut at the top and old prices are printed at the bottom. The site crops the bottom off and keeps the art front and center. For the sharpest result, re-export clean 1440×1800 versions and drop them in with the same filenames (`assets/05.jpg` …).
- **`assets/14.jpg` (Dispensary)** is the *"More Blueprints Coming Soon"* artwork, so Dispensary is set to `status: "soon"`. When it's ready, add its real cover and change the status to `"available"`.
- `assets/afa-logo.png` is the original AFA crest. `afa-crest.webp/jpg` are web-sized copies used on the page.
- All originally supplied logos and icons are kept in `assets/`.

## Roadmap (from the build handoff)
Individual blueprint pages · Blueprint Finder quiz · General's Vault membership · sample pages · Discord purchase roles · Frequency Cards · student dashboard · real testimonials (only once they exist).

---

Educational content only. Not legal, tax, financial or investment advice. No guaranteed results.
© Ayo Frequency Academy.
