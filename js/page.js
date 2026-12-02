/* ==========================================================================
   AYO FREQUENCY ACADEMY — PRODUCT PAGE + LIBRARY CHROME
   Nav, mobile drawer, footer, buy boxes, inline waitlist and page previews.
   Needs: js/config.js, js/academy.js
   ========================================================================== */
(() => {
  "use strict";
  const CFG = window.AFA_CONFIG || {};
  const AFA = window.AFA || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* toast */
  const toastEl = $("#toast");
  let toastT;
  const toast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("show"), 2800);
  };
  window.AFA_TOAST = toast;

  /* footer */
  const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
  const social = $("#social");
  if (social) {
    const names = { instagram: "Instagram", youtube: "YouTube", tiktok: "TikTok", x: "X", discord: "Discord" };
    social.innerHTML = Object.entries(CFG.links || {}).filter(([, u]) => u)
      .map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${names[k] || k}</a>`).join("");
  }

  /* nav */
  const nav = $("#nav");
  const onScroll = () => nav && nav.classList.toggle("scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const drawer = $("#drawer"), menuBtn = $(".menu-btn");
  function toggleMenu(force) {
    if (!drawer || !menuBtn) return;
    const open = force !== undefined ? force : drawer.hidden;
    drawer.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  if (drawer) drawer.addEventListener("click", (e) => { if (e.target.closest("a")) toggleMenu(false); });
  document.addEventListener("click", (e) => {
    if (drawer && !drawer.hidden && !drawer.contains(e.target) && menuBtn && !menuBtn.contains(e.target)) toggleMenu(false);
  });

  /* ---------------- product buy boxes ---------------- */
  const productId = document.body.dataset.product;
  if (productId) {
    const c = (CFG.checkout && CFG.checkout[productId]) || {};
    const url = AFA.checkoutUrl ? AFA.checkoutUrl(productId) : c.url;
    const price = c.price === "" || c.price == null ? "" : (/^\d/.test(String(c.price)) ? (CFG.currency || "$") + c.price : String(c.price));

    $$("[data-price]").forEach((el) => { if (price) { $("strong", el).textContent = price; el.hidden = false; } });

    if (url) {
      $$("[data-buy-btn]").forEach((a) => { a.href = url; a.target = "_blank"; });
      $$("[data-buy]").forEach((a) => { a.href = url; a.target = "_blank"; a.rel = "noopener"; });
    } else {
      // No checkout link yet → the buy box becomes a waitlist
      $$("[data-buy-btn]").forEach((a) => {
        a.textContent = "Get notified →";
        a.addEventListener("click", (e) => {
          e.preventDefault();
          const form = a.closest("section").querySelector("[data-wait]");
          if (form) { form.hidden = false; $("input", form).focus(); }
          else toast("Checkout is opening soon.");
        });
      });
      $$("[data-buy]").forEach((a) => { a.textContent = "Get notified →"; a.href = "#get"; });
      if (AFA.canNotify && AFA.canNotify()) {
        // the email form IS the call to action — no duplicate button
        $$("[data-wait]").forEach((f) => { f.hidden = false; });
        $$("[data-buy-btn]").forEach((a) => { a.hidden = true; });
      }
    }

    $$("[data-wait]").forEach((form) => {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const input = $("input", form), msg = $(".notify-msg", form);
        msg.textContent = "Sending…";
        const res = AFA.joinWaitlist ? await AFA.joinWaitlist(input.value, productId, document.title) : { ok: false, message: "Please try again shortly." };
        msg.textContent = res.message;
        if (res.ok) form.reset();
      });
    });
  }

  /* ---------------- page previews (lightbox) ---------------- */
  const peek = $("[data-peek]"), lb = $("#lightbox");
  if (peek && lb) {
    const items = $$("button", peek);
    const img = $("#lbImg"), count = $("#lbCount");
    let i = 0, last = null;
    const show = (n) => {
      i = (n + items.length) % items.length;
      img.src = items[i].dataset.src;
      img.alt = items[i].getAttribute("aria-label").replace(/^Preview:\s*/, "");
      count.textContent = `${i + 1} / ${items.length}`;
    };
    const open = (n) => { last = document.activeElement; show(n); lb.hidden = false; document.body.classList.add("locked"); $(".close", lb).focus(); };
    const close = () => { lb.hidden = true; document.body.classList.remove("locked"); if (last) last.focus(); };
    items.forEach((b, n) => b.addEventListener("click", () => open(n)));
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") show(i + 1);
      if (e.key === "ArrowLeft") show(i - 1);
    });
    window.AFA_LB = { close, next: () => show(i + 1), prev: () => show(i - 1) };
  }

  /* ---------------- actions ---------------- */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-action]");
    if (!t) return;
    const a = t.dataset.action;
    if (a === "menu") toggleMenu();
    else if (a === "lb-close" && window.AFA_LB) window.AFA_LB.close();
    else if (a === "lb-next" && window.AFA_LB) window.AFA_LB.next();
    else if (a === "lb-prev" && window.AFA_LB) window.AFA_LB.prev();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggleMenu(false); });
})();
