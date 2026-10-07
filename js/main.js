/* ==========================================================================
   AYO FREQUENCY ACADEMY — INTERACTIONS
   No dependencies. Data: js/blueprints.js · Settings: js/config.js
   ========================================================================== */
(() => {
  "use strict";

  const CFG = window.AFA_CONFIG || {};
  const BP = window.AFA_BLUEPRINTS || [];
  const PATHS = window.AFA_PATHS || {};
  const BUNDLES = window.AFA_BUNDLES || [];
  const TOTAL = BP.length;

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const checkout = (n) => (CFG.checkout && CFG.checkout[n]) || { url: "", price: "" };
  const bundleCfg = (k) => (CFG.bundles && CFG.bundles[k]) || { url: "", price: "" };
  const money = (p) => (p === "" || p == null ? "" : (/^\d/.test(String(p)) ? (CFG.currency || "$") + p : String(p)));
  const canNotify = () => Boolean(CFG.formEndpoint || CFG.contactEmail);
  const byN = (n) => BP.find((b) => b.n === n);

  /* ---------------- toast ---------------- */
  const toastEl = $("#toast");
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("show"), 2800);
  }

  /* ---------------- year + social ---------------- */
  $("#year").textContent = new Date().getFullYear();
  const socialNames = { instagram: "Instagram", youtube: "YouTube", tiktok: "TikTok", x: "X", discord: "Discord" };
  $("#social").innerHTML = Object.entries(CFG.links || {})
    .filter(([, url]) => url)
    .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${socialNames[k] || k}</a>`)
    .join("");

  /* ---------------- scroll: progress, nav, dock ---------------- */
  const progress = $("#progress"), nav = $("#nav"), dock = $(".dock");
  let lastY = 0, ticking = false;
  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle("scrolled", y > 40);
    if (dock) dock.classList.toggle("hide", y > lastY && y > 400);
    lastY = y;
    ticking = false;
  }
  addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  /* ---------------- active nav link ---------------- */
  const navLinks = $$(".nav-links a");
  const sectionIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navLinks.forEach((a) => { const t = $(a.getAttribute("href")); if (t) sectionIO.observe(t); });

  /* ---------------- reveal on scroll ---------------- */
  let pending = [];
  function revealCheck() {
    if (!pending.length) return;
    const limit = innerHeight * 0.94;
    pending = pending.filter((el) => {
      if (el.getBoundingClientRect().top < limit) {
        el.classList.add("in");
        // hand control back to the element's own hover transforms
        setTimeout(() => el.classList.remove("reveal", "in"), 900);
        return false;
      }
      return true;
    });
  }
  const revealIO = { observe: (el) => { pending.push(el); revealCheck(); } };
  $$(".reveal").forEach((el) => revealIO.observe(el));
  addEventListener("scroll", () => requestAnimationFrame(revealCheck), { passive: true });
  addEventListener("resize", revealCheck);

  /* ---------------- hero pixel field ---------------- */
  const field = $(".pixel-field");
  if (field && !reduceMotion) {
    const cells = 18;
    for (let i = 0; i < cells; i++) {
      const s = document.createElement("i");
      s.style.left = Math.floor(Math.random() * 30) * 56 + 1 + "px";
      s.style.top = Math.floor(Math.random() * 18) * 56 + 1 + "px";
      s.style.animationDelay = (Math.random() * 6).toFixed(2) + "s";
      s.style.animationDuration = (4 + Math.random() * 5).toFixed(2) + "s";
      field.appendChild(s);
    }
  }

  /* ---------------- library ---------------- */
  const productsEl = $("#products");
  let currentFilter = "all";

  function card(p, i) {
    const c = checkout(p.n);
    const soon = p.status === "soon";
    const price = money(c.price);
    return `
    <article class="product" style="animation-delay:${Math.min(i, 8) * 45}ms">
      <a class="cover" href="#blueprint-${p.n}" aria-label="Open ${esc(p.title)}">
        <img src="${esc(p.image)}" alt="${esc(p.title)} cover artwork" loading="lazy" width="720" height="900">
        ${soon ? `<span class="badge-soon">COMING SOON</span>` : ""}
        ${p.titled ? "" : `<h3 class="cover-title">${esc(p.title.replace(/ Blueprint$/, ""))}</h3>`}
        <span class="cover-meta"><span class="serial">${p.n} / ${TOTAL}</span><span class="tag">${esc(p.tag)}</span></span>
      </a>
      <div class="p-body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.short)}</p>
        <div class="p-foot">
          <div class="p-price">${price ? `<strong>${esc(price)}</strong><span>Digital blueprint</span>` : `<strong>Blueprint</strong><span>${soon ? "In development" : "Digital resource"}</span>`}</div>
          <a class="p-cta ${soon ? "soon" : ""}" href="#blueprint-${p.n}">${soon ? "Get notified" : "Get Blueprint →"}</a>
        </div>
      </div>
    </article>`;
  }

  function renderProducts() {
    const list = currentFilter === "all" ? BP : BP.filter((p) => p.cat === currentFilter);
    productsEl.innerHTML = list.map(card).join("");
    $("#libCount").textContent = list.length;
    $("#libLabel").textContent = currentFilter === "all" ? "Blueprints in the library" : (PATHS[currentFilter] ? PATHS[currentFilter].label : "") + " blueprints";
  }

  function setFilter(f) {
    currentFilter = f;
    $$("#filters .chip").forEach((c) => {
      const on = c.dataset.filter === f;
      c.classList.toggle("active", on);
      c.setAttribute("aria-selected", on);
    });
    renderProducts();
  }

  $("#filters").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (chip) setFilter(chip.dataset.filter);
  });
  $$("[data-filter-link]").forEach((a) => a.addEventListener("click", () => setFilter(a.dataset.filterLink)));
  renderProducts();

  /* ---------------- acquisition series ---------------- */
  const acqOrder = ["10", "02", "11", "12", "13", "14"];
  const acqLabel = { "10": "ACQUISITION", "02": "REAL ESTATE", "11": "ASSET", "12": "OPERATIONS", "13": "RETAIL", "14": "REGULATED" };
  const acqName = { "10": "Car Rental", "02": "Wholesale", "11": "Self Storage", "12": "Print Shop", "13": "Smoke Shop", "14": "Dispensary" };
  $("#acqGrid").innerHTML = acqOrder.map((n) => {
    const p = byN(n); if (!p) return "";
    return `<a class="acq reveal" href="#blueprint-${n}">
      <img src="${esc(p.image)}" alt="" loading="lazy">
      ${p.status === "soon" ? `<span class="soon-pill">COMING SOON</span>` : ""}
      <span class="arrow" aria-hidden="true">↗</span>
      <span class="serial">${n} / ${acqLabel[n]}</span>
      <h3>${acqName[n]}</h3>
      <p>${esc(p.short)}</p>
    </a>`;
  }).join("");
  $$("#acqGrid .reveal").forEach((el) => revealIO.observe(el));

  /* ---------------- bundles ---------------- */
  $("#bundles").innerHTML = BUNDLES.map((b) => {
    const items = b.includes === "all" ? BP : b.includes.map(byN).filter(Boolean);
    const c = bundleCfg(b.key);
    const price = money(c.price);
    const thumbs = items.slice(0, 4).map((p) => `<img src="${esc(p.image)}" alt="" loading="lazy">`).join("");
    const more = items.length > 4 ? `<span>+${items.length - 4}</span>` : "";
    const list = b.includes === "all"
      ? ["All " + TOTAL + " blueprints", "Every future release", "Bonus templates & resources", "Updates to what you own"]
      : items.map((p) => p.title.replace(/ Blueprint$/, ""));
    return `<article class="bundle ${b.featured ? "featured" : ""} reveal">
      <span class="b-serial">${esc(b.serial)}</span>
      <h3>${esc(b.name)}</h3>
      <p class="b-line">${esc(b.line)}</p>
      <div class="b-thumbs">${thumbs}${more}</div>
      <ul class="b-list">${list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="b-foot">
        <div>${price ? `<strong>${esc(price)}</strong>` : `<small>${items.length} blueprint${items.length > 1 ? "s" : ""}</small>`}</div>
        <a class="btn ${b.featured ? "btn-gold" : "btn-dark"}" href="#bundle-${b.key}">${c.url ? "Get the pack →" : "Join waitlist →"}</a>
      </div>
    </article>`;
  }).join("");
  $$("#bundles .reveal").forEach((el) => revealIO.observe(el));
  $("#vaultCta").addEventListener("click", () => { location.hash = "bundle-vault"; });

  /* ---------------- modal ---------------- */
  const modal = $("#modal"), mCard = $(".modal-card", modal);
  const mArt = $("#mArt"), mArtWrap = $(".m-art", modal);
  const mBuy = $("#mBuy"), mNotify = $("#mNotify"), mNotifyMsg = $("#mNotifyMsg"), mNotifyLabel = $("#mNotifyLabel");
  const mNav = $(".m-nav", modal);
  let current = null; // { type:'bp'|'bundle', id }
  let lastFocus = null;

  function setBuy({ url, soon, label, notifyText, subject }) {
    mNotifyMsg.textContent = "";
    mNotify.reset();
    mNotify.dataset.subject = subject;
    if (url && !soon) {
      mBuy.hidden = false;
      mBuy.href = url;
      mBuy.target = "_blank";
      mBuy.textContent = label;
      mBuy.onclick = null;
      mNotify.hidden = true;
    } else if (canNotify()) {
      mBuy.hidden = true;
      mNotify.hidden = false;
      mNotifyLabel.textContent = notifyText;
    } else {
      mBuy.hidden = false;
      mBuy.removeAttribute("target");
      mBuy.href = "#";
      mBuy.textContent = soon ? "Coming soon" : label;
      mBuy.onclick = (e) => { e.preventDefault(); toast(soon ? "This blueprint is in development — check back soon." : "Checkout is opening soon. Check back shortly."); };
      mNotify.hidden = true;
    }
  }

  function openBlueprint(n) {
    const p = byN(n); if (!p) return false;
    const c = checkout(n);
    const soon = p.status === "soon";
    current = { type: "bp", id: n };
    mArtWrap.classList.remove("crest-art");
    mArt.src = p.image; mArt.alt = p.title + " cover artwork";
    $("#mSerial").textContent = `${p.n} / ${TOTAL} · ${(PATHS[p.cat] ? PATHS[p.cat].label : p.tag).toUpperCase()}${soon ? " · COMING SOON" : ""}`;
    $("#mTitle").textContent = p.title;
    $("#mDesc").textContent = p.details;
    $("#mInside").innerHTML = p.inside.map((x) => `<li>${esc(x)}</li>`).join("");
    const price = money(c.price);
    $("#mPrice").innerHTML = price ? `<strong>${esc(price)}</strong><span>One-time · digital delivery</span>` : "";
    setBuy({ url: c.url, soon, label: "Get Blueprint →", subject: p.title,
      notifyText: soon ? "This blueprint is in development. Be first to know when it opens." : "Checkout opens soon. Leave your email and we'll send you the link." });
    mNav.hidden = false;
    show();
    return true;
  }

  function openBundle(key) {
    const b = BUNDLES.find((x) => x.key === key); if (!b) return false;
    const c = bundleCfg(key);
    const items = b.includes === "all" ? BP : b.includes.map(byN).filter(Boolean);
    current = { type: "bundle", id: key };
    mArtWrap.classList.add("crest-art");
    mArt.src = "assets/afa-crest.jpg"; mArt.alt = "";
    $("#mSerial").textContent = b.serial;
    $("#mTitle").textContent = b.name;
    $("#mDesc").textContent = b.includes === "all"
      ? "The General's Vault — the complete Frequency. Every current blueprint, every future release, bonus templates and updates to the resources you own."
      : `${b.line}. ${items.length} blueprints, one path.`;
    $("#mInside").innerHTML = items.map((p) => `<li>${p.n} · ${esc(p.title)}</li>`).join("");
    const price = money(c.price);
    $("#mPrice").innerHTML = price ? `<strong>${esc(price)}</strong><span>One-time · digital delivery</span>` : "";
    setBuy({ url: c.url, soon: false, label: b.featured ? "Unlock the Vault →" : "Get the pack →", subject: b.name,
      notifyText: `${b.name} opens soon. Join the waitlist and get first access.` });
    mNav.hidden = true;
    show();
    return true;
  }

  function show() {
    if (modal.hidden) lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("locked");
    mCard.scrollTop = 0;
    mCard.focus({ preventScroll: true });
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    current = null;
    document.body.classList.remove("locked");
    if (/^#(blueprint|bundle)-/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function step(dir) {
    if (!current || current.type !== "bp") return;
    const i = BP.findIndex((b) => b.n === current.id);
    const next = BP[(i + dir + TOTAL) % TOTAL];
    history.replaceState(null, "", "#blueprint-" + next.n);
    openBlueprint(next.n);
  }

  function route() {
    const h = location.hash;
    let m;
    if ((m = h.match(/^#blueprint-(\d{2})/))) return openBlueprint(m[1]);
    if ((m = h.match(/^#bundle-([a-z]+)/))) return openBundle(m[1]);
    if (!modal.hidden) closeModal();
  }
  addEventListener("hashchange", route);
  route();

  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  // notify form
  mNotify.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = $("#mEmail").value.trim();
    const subject = mNotify.dataset.subject || "Frequency Academy";
    if (!email) return;
    if (CFG.formEndpoint) {
      mNotifyMsg.textContent = "Sending…";
      try {
        const r = await fetch(CFG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ email, interest: subject, source: "Ayo Frequency Academy website" })
        });
        mNotifyMsg.textContent = r.ok ? "You're on the list. Watch your inbox." : "Something went wrong — please try again.";
        if (r.ok) mNotify.reset();
      } catch {
        mNotifyMsg.textContent = "Network error — please try again.";
      }
    } else if (CFG.contactEmail) {
      location.href = `mailto:${CFG.contactEmail}?subject=${encodeURIComponent("Waitlist: " + subject)}&body=${encodeURIComponent("Please notify me when " + subject + " is available.\n\nEmail: " + email)}`;
      mNotifyMsg.textContent = "Opening your email app…";
    }
  });

  /* ---------------- search ---------------- */
  const search = $("#search"), sInput = $("#searchInput"), sResults = $("#searchResults");
  function renderSearch(q) {
    const s = q.toLowerCase().trim();
    const list = s
      ? BP.filter((p) => (p.title + " " + p.short + " " + p.tag + " " + (PATHS[p.cat] ? PATHS[p.cat].label : "") + " " + p.inside.join(" ")).toLowerCase().includes(s))
      : BP.slice(0, 6);
    sResults.innerHTML = list.map((p) => `
      <a class="s-item" href="#blueprint-${p.n}">
        <img src="${esc(p.image)}" alt="" loading="lazy">
        <span><strong>${p.n} · ${esc(p.title)}</strong><small>${esc(p.short)}</small></span>
      </a>`).join("") || `<p class="s-empty">No blueprint found for “${esc(q)}”.</p>`;
  }
  function openSearch() {
    lastFocus = document.activeElement;
    search.hidden = false;
    document.body.classList.add("locked");
    sInput.value = "";
    renderSearch("");
    setTimeout(() => sInput.focus(), 30);
  }
  function closeSearch() {
    if (search.hidden) return;
    search.hidden = true;
    if (modal.hidden) document.body.classList.remove("locked");
  }
  sInput.addEventListener("input", () => renderSearch(sInput.value));
  sResults.addEventListener("click", (e) => { if (e.target.closest(".s-item")) closeSearch(); });
  sInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { const first = $(".s-item", sResults); if (first) { closeSearch(); location.hash = first.getAttribute("href").slice(1); } }
  });

  /* ---------------- mobile drawer ---------------- */
  const drawer = $("#drawer"), menuBtn = $(".menu-btn");
  function toggleMenu(force) {
    const open = force !== undefined ? force : drawer.hidden;
    drawer.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  drawer.addEventListener("click", (e) => { if (e.target.closest("a")) toggleMenu(false); });
  document.addEventListener("click", (e) => {
    if (!drawer.hidden && !drawer.contains(e.target) && !menuBtn.contains(e.target)) toggleMenu(false);
  });

  /* ---------------- global actions ---------------- */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-action]");
    if (!t) return;
    const a = t.dataset.action;
    if (a === "search") { toggleMenu(false); openSearch(); }
    else if (a === "close-search") closeSearch();
    else if (a === "close-modal") closeModal();
    else if (a === "menu") toggleMenu();
    else if (a === "prev") step(-1);
    else if (a === "next") step(1);
    else if (a === "share") {
      const url = location.href;
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject())
        .then(() => toast("Link copied"))
        .catch(() => toast(url));
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (!search.hidden) closeSearch(); else if (!modal.hidden) closeModal(); else toggleMenu(false); }
    if (!modal.hidden && current && current.type === "bp" && (e.key === "ArrowRight" || e.key === "ArrowLeft") && document.activeElement.tagName !== "INPUT") step(e.key === "ArrowRight" ? 1 : -1);
    if (e.key === "/" && search.hidden && modal.hidden && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
    // focus trap
    if (e.key === "Tab") {
      const box = !search.hidden ? search : !modal.hidden ? mCard : null;
      if (!box) return;
      const f = $$('a[href],button:not([disabled]),input,[tabindex]:not([tabindex="-1"])', box).filter((el) => !el.hidden && el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
