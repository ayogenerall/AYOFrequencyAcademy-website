/* ==========================================================================
   AYO FREQUENCY ACADEMY — MY LIBRARY
   Passwordless sign-in (email link) → list owned blueprints → download.
   Downloads come from the private Supabase bucket through the "download"
   Edge Function, which checks ownership and returns a 2-minute link.
   ========================================================================== */
(() => {
  "use strict";
  const CFG = window.AFA_CONFIG || {};
  const SB = CFG.supabase || {};
  const BP = window.AFA_BLUEPRINTS || [];
  const toast = window.AFA_TOAST || ((m) => alert(m));
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const views = { out: $("#signedOut"), in: $("#signedIn"), none: $("#notReady") };
  const showView = (v) => Object.entries(views).forEach(([k, el]) => { el.hidden = k !== v; });

  if (!SB.url || !SB.key || !window.supabase) { showView("none"); return; }

  const sb = window.supabase.createClient(SB.url, SB.key, {
    auth: { flowType: "implicit", persistSession: true, detectSessionInUrl: true, autoRefreshToken: true }
  });

  const params = new URLSearchParams(location.search);
  const purchased = params.get("purchased");
  const banner = $("#libBanner");
  const titleOf = (id) => (BP.find((b) => b.n === id) || {}).title || "your blueprint";
  if (purchased) {
    banner.textContent = `Payment received. Thank you. Sign in with the email you used at checkout to download ${titleOf(purchased)}.`;
    banner.hidden = false;
  }
  if (/error_description=/.test(location.hash)) {
    const err = new URLSearchParams(location.hash.slice(1)).get("error_description");
    banner.textContent = (err || "That sign-in link has expired.") + " Request a new link below.";
    banner.hidden = false;
    history.replaceState(null, "", location.pathname + location.search);
  }

  /* ---------- sign in ---------- */
  $("#signInForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = $("#libEmail").value.trim().toLowerCase();
    const msg = $("#signInMsg");
    msg.textContent = "Sending your link…";
    const redirect = location.origin + location.pathname + (purchased ? `?purchased=${encodeURIComponent(purchased)}` : "");
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: redirect, shouldCreateUser: true } });
    msg.textContent = error
      ? (/rate|seconds/i.test(error.message) ? "Please wait a minute before requesting another link." : "We couldn't send the link. Check the email and try again.")
      : `Check ${email} for your sign-in link. It opens this page, signed in.`;
  });

  $("#signOut").addEventListener("click", async () => { await sb.auth.signOut(); render(null); });

  /* ---------- library ---------- */
  async function loadLibrary(session, attempt = 0) {
    $("#libWho").textContent = session.user.email;
    const grid = $("#libGrid");
    grid.innerHTML = `<p class="lib-empty">Loading your blueprints…</p>`;

    const { data: owned, error } = await sb.rpc("my_library");
    if (error) { grid.innerHTML = `<p class="lib-empty">We couldn't load your library. Refresh to try again.</p>`; return; }
    const ids = (owned || []).map((r) => r.product_id);

    if (!ids.length) {
      // a purchase can take a few seconds to arrive from Stripe
      if (purchased && attempt < 6) { setTimeout(() => loadLibrary(session, attempt + 1), 4000); grid.innerHTML = `<p class="lib-empty">Confirming your purchase…</p>`; return; }
      grid.innerHTML = `<div class="lib-empty"><p>No blueprints on <strong>${esc(session.user.email)}</strong> yet.</p><p>Bought with another email? Sign out and use that one.</p><a class="btn btn-gold" href="index.html#library">Browse the library →</a></div>`;
      return;
    }

    const { data: products } = await sb.from("products").select("id, title, status").in("id", ids);
    const byId = Object.fromEntries((products || []).map((p) => [p.id, p]));
    grid.innerHTML = ids.sort().map((id) => {
      const local = BP.find((b) => b.n === id) || {};
      const p = byId[id] || {};
      const live = p.status === "live";
      return `<article class="lib-item">
        <img src="${esc(local.image || "assets/afa-crest.jpg")}" alt="${esc(p.title || local.title || "")} cover" loading="lazy">
        <div class="b">
          <p class="s">${esc(id)} · ${live ? "READY" : "IN PRODUCTION"}</p>
          <h3>${esc(p.title || local.title || "Blueprint " + id)}</h3>
          ${live
            ? `<button class="btn btn-gold" type="button" data-download="${esc(id)}">Download PDF ↓</button>`
            : `<span class="btn btn-ghost" aria-disabled="true">Releasing soon</span>`}
        </div>
      </article>`;
    }).join("");
    if (purchased) banner.textContent = `${titleOf(purchased)} is in your library. Download it below.`;
  }

  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-download]");
    if (!b) return;
    const id = b.dataset.download, label = b.textContent;
    b.disabled = true; b.textContent = "Preparing…";
    try {
      const { data, error } = await sb.functions.invoke("download", { body: { product_id: id } });
      if (error) {
        let m = "Download failed. Please try again.";
        try { const j = await error.context.json(); if (j && j.error) m = j.error; } catch { /* keep default */ }
        toast(m);
      } else if (data && data.url) {
        location.href = data.url;
      }
    } finally {
      b.disabled = false; b.textContent = label;
    }
  });

  function render(session) {
    if (session) { showView("in"); loadLibrary(session); }
    else showView("out");
  }

  sb.auth.getSession().then(({ data }) => render(data.session));
  sb.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_IN" || event === "SIGNED_OUT") render(session);
  });
})();
