/* ==========================================================================
   AYO FREQUENCY ACADEMY — SHARED COMMERCE HELPERS
   Used by every page. No dependencies.
   • AFA.checkoutUrl(id)   → Stripe Payment Link with the product attached
   • AFA.joinWaitlist(...) → saves an email to Supabase (or the fallbacks)
   ========================================================================== */
(() => {
  "use strict";
  const CFG = window.AFA_CONFIG || {};
  const SB = CFG.supabase || {};
  const hasSupabase = () => Boolean(SB.url && SB.key);

  /* The product id travels to Stripe as client_reference_id so the
     stripe-webhook function knows which blueprint was bought. */
  function checkoutUrl(id) {
    const c = (CFG.checkout && CFG.checkout[id]) || (CFG.bundles && CFG.bundles[id]) || {};
    if (!c.url) return "";
    try {
      const u = new URL(c.url);
      if (/(^|\.)stripe\.com$/.test(u.hostname) && !u.searchParams.has("client_reference_id")) {
        u.searchParams.set("client_reference_id", id);
      }
      return u.toString();
    } catch {
      return c.url;
    }
  }

  const canNotify = () => hasSupabase() || Boolean(CFG.formEndpoint || CFG.contactEmail);

  /* Returns { ok, message } */
  async function joinWaitlist(email, productId, subject) {
    email = String(email || "").trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { ok: false, message: "Enter a valid email address." };

    if (hasSupabase()) {
      try {
        const r = await fetch(SB.url.replace(/\/$/, "") + "/rest/v1/waitlist", {
          method: "POST",
          headers: { apikey: SB.key, Authorization: "Bearer " + SB.key, "Content-Type": "application/json", Prefer: "return=minimal" },
          body: JSON.stringify({ email, product_id: productId || null, source: "website" })
        });
        if (r.ok || r.status === 409) return { ok: true, message: "You're on the list. Watch your inbox." };
        return { ok: false, message: "Something went wrong. Please try again." };
      } catch {
        return { ok: false, message: "Network error. Please try again." };
      }
    }
    if (CFG.formEndpoint) {
      try {
        const r = await fetch(CFG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ email, interest: subject || productId, source: "Ayo Frequency Academy website" })
        });
        return r.ok ? { ok: true, message: "You're on the list. Watch your inbox." } : { ok: false, message: "Something went wrong. Please try again." };
      } catch {
        return { ok: false, message: "Network error. Please try again." };
      }
    }
    if (CFG.contactEmail) {
      location.href = `mailto:${CFG.contactEmail}?subject=${encodeURIComponent("Waitlist: " + (subject || productId))}&body=${encodeURIComponent("Please notify me when " + (subject || productId) + " is available.\n\nEmail: " + email)}`;
      return { ok: true, message: "Opening your email app…" };
    }
    return { ok: false, message: "Checkout is opening soon. Check back shortly." };
  }

  window.AFA = { checkoutUrl, canNotify, joinWaitlist, hasSupabase };
})();
