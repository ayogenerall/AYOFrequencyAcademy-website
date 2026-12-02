// =====================================================================
// stripe-webhook — records paid checkouts as purchases
// Ready now; switches on when you add two secrets in Supabase:
//   STRIPE_SECRET_KEY      sk_live_... (or sk_test_...)
//   STRIPE_WEBHOOK_SECRET  whsec_...   (from the Stripe webhook endpoint)
// Optional: SITE_URL (e.g. https://ayofrequency.com) — when set, buyers get
// a sign-in link by email that opens their Library.
//
// How a checkout is matched to a product (first that works):
//   1. session.metadata.product_id
//   2. session.client_reference_id   (the website adds ?client_reference_id=06)
//   3. the line item's Stripe price id = products.stripe_price_id
// =====================================================================
import Stripe from "npm:stripe@17.7.0";
import { createClient } from "npm:@supabase/supabase-js@2.49.4";

const STRIPE_KEY = Deno.env.get("STRIPE_SECRET_KEY");
const WEBHOOK_SECRET = Deno.env.get("STRIPE_WEBHOOK_SECRET");
const SITE_URL = (Deno.env.get("SITE_URL") || "").replace(/\/$/, "");

const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  if (!STRIPE_KEY || !WEBHOOK_SECRET) return json({ error: "Stripe is not connected yet." }, 503);

  const stripe = new Stripe(STRIPE_KEY);
  const body = await req.text();
  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(
      body, req.headers.get("stripe-signature") || "", WEBHOOK_SECRET,
      undefined, Stripe.createSubtleCryptoProvider(),
    );
  } catch {
    return json({ error: "Invalid signature" }, 400);
  }

  try {
    if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
      const s = event.data.object as Stripe.Checkout.Session;
      if (s.payment_status !== "paid" && s.payment_status !== "no_payment_required") return json({ received: true });

      const email = (s.customer_details?.email || s.customer_email || "").toLowerCase().trim();
      if (!email) return json({ error: "Checkout has no email" }, 422);

      // 1–2: metadata / client_reference_id
      const candidates = [s.metadata?.product_id, s.client_reference_id].filter(Boolean) as string[];
      let productId: string | null = null;
      for (const c of candidates) {
        const { data } = await admin.from("products").select("id").eq("id", c).maybeSingle();
        if (data) { productId = data.id; break; }
      }
      // 3: Stripe price id
      if (!productId) {
        const items = await stripe.checkout.sessions.listLineItems(s.id, { limit: 10 });
        const priceIds = items.data.map((i) => i.price?.id).filter(Boolean) as string[];
        if (priceIds.length) {
          const { data } = await admin.from("products").select("id").in("stripe_price_id", priceIds).limit(1);
          productId = data?.[0]?.id ?? null;
        }
      }
      if (!productId) return json({ error: "No matching product for this checkout" }, 422);

      const { error } = await admin.from("purchases").upsert({
        email,
        product_id: productId,
        source: "stripe",
        status: "paid",
        amount_cents: s.amount_total ?? null,
        currency: s.currency ?? null,
        stripe_session_id: s.id,
        stripe_payment_intent: typeof s.payment_intent === "string" ? s.payment_intent : s.payment_intent?.id ?? null,
      }, { onConflict: "stripe_session_id", ignoreDuplicates: true });
      if (error) throw error;

      // Email the buyer a sign-in link straight to their Library
      if (SITE_URL) {
        await admin.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: `${SITE_URL}/library.html?purchased=${encodeURIComponent(productId)}` },
        });
      }
    }

    if (event.type === "charge.refunded") {
      const charge = event.data.object as Stripe.Charge;
      const pi = typeof charge.payment_intent === "string" ? charge.payment_intent : charge.payment_intent?.id;
      if (pi && charge.refunded) {
        await admin.from("purchases").update({ status: "refunded" }).eq("stripe_payment_intent", pi);
      }
    }
  } catch (e) {
    console.error("stripe-webhook", e);
    return json({ error: "Webhook handler failed" }, 500); // Stripe will retry
  }
  return json({ received: true });
});
