/* ==========================================================================
   AYO FREQUENCY ACADEMY — SITE CONFIG
   --------------------------------------------------------------------------
   This is the ONE file to edit when you go live.
   • Paste real checkout links (Stripe Payment Links, Gumroad, Lemon Squeezy,
     Shopify, Stan, etc.) into `checkout` below.
   • Set a price to show it on the card. Leave "" to hide the price.
   • Any blueprint/bundle without a URL shows a "Join the waitlist" flow
     instead of a dead button.
   ========================================================================== */

window.AFA_CONFIG = {
  brand: "Ayo Frequency Academy",

  /* Where "Join the waitlist" / "Get notified" submissions go.
     Option A (recommended): a form endpoint such as Formspree
       e.g. "https://formspree.io/f/xxxxxxx"
     Option B: leave formEndpoint "" and set contactEmail — the site
       will open the visitor's email app instead. */
  formEndpoint: "",
  contactEmail: "",

  /* Social / community links. Leave "" to hide. */
  links: {
    instagram: "",
    youtube: "",
    tiktok: "",
    x: "",
    discord: ""
  },

  /* Currency label shown before prices. */
  currency: "$",

  /* Per-blueprint checkout + price. Keys are the blueprint numbers. */
  checkout: {
    "01": { url: "", price: "" }, // Medical Courier
    "02": { url: "", price: "" }, // Real Estate Wholesale
    "03": { url: "", price: "" }, // Lawn & Landscaping
    "04": { url: "", price: "" }, // Shared Postcard Playbook
    "05": { url: "", price: "" }, // Personal Credit
    "06": { url: "", price: "" }, // Business Credit
    "07": { url: "", price: "" }, // Living Trust
    "08": { url: "", price: "" }, // Family First Wealth Building
    "09": { url: "", price: "" }, // Clothes Reselling
    "10": { url: "", price: "" }, // Car Rental
    "11": { url: "", price: "" }, // Self Storage
    "12": { url: "", price: "" }, // Print Shop
    "13": { url: "", price: "" }, // Smoke Shop
    "14": { url: "", price: "" }, // Dispensary
    "15": { url: "", price: "" }, // Amazon FBA
    "16": { url: "", price: "" }  // Tufting
  },

  /* Bundles + The General's Vault (all-access). */
  bundles: {
    builder:     { url: "", price: "" },
    capital:     { url: "", price: "" },
    acquisition: { url: "", price: "" },
    vault:       { url: "", price: "" }
  }
};
