/* ==========================================================================
   BLUEPRINT LIBRARY DATA
   Order follows the official blueprint order (01–16).
   • cat: income | business | creative | acquisition | credit | legacy
   • titled: true when the title is already printed on the artwork
     (so the site does not stack a second title on top of it)
   • status: "available" | "soon"
   Prices + checkout links live in js/config.js.
   ========================================================================== */

window.AFA_PATHS = {
  income:      { label: "Build Income",     num: "01" },
  business:    { label: "Build Business",   num: "02" },
  creative:    { label: "Creative",         num: "03" },
  acquisition: { label: "Acquire Assets",   num: "04" },
  credit:      { label: "Credit & Capital", num: "05" },
  legacy:      { label: "Legacy",           num: "06" }
};

window.AFA_BLUEPRINTS = [
  { n: "01", slug: "medical-courier", title: "Medical Courier Blueprint", cat: "income", tag: "Income", image: "assets/01.jpg", titled: false, status: "available",
    short: "Build a structured medical courier operation around recurring local demand.",
    details: "A practical framework for understanding medical courier models, setup, operations, client acquisition and scaling considerations.",
    inside: ["How the medical courier model works", "Setup, compliance and insurance questions to answer", "Finding and pitching recurring clients", "Routing, operations and scaling considerations"] },

  { n: "02", slug: "real-estate-wholesale", title: "Real Estate Wholesale Blueprint", cat: "acquisition", tag: "Real Estate", image: "assets/02.jpg", titled: false, status: "available",
    short: "Understand lead generation, deal analysis, contracts and dispositions.",
    details: "A framework for evaluating leads, analyzing opportunities, understanding contracts, dispositions and the operating side of wholesaling.",
    inside: ["Lead generation channels", "Deal analysis fundamentals", "Contracts and assignment concepts", "Dispositions and buyer lists"] },

  { n: "03", slug: "lawn-landscaping", title: "Lawn & Landscaping Blueprint", cat: "business", tag: "Business", image: "assets/03.jpg", titled: false, status: "available",
    short: "Build a local service business around recurring residential and commercial demand.",
    details: "Positioning, service structure, estimating, customer acquisition, operations and growth considerations for a lawn and landscaping business.",
    inside: ["Positioning and service packages", "Estimating and pricing", "Winning residential and commercial accounts", "Crews, equipment and growth"] },

  { n: "04", slug: "shared-postcard-playbook", title: "The Shared Postcard Playbook", cat: "business", tag: "Marketing", image: "assets/04.jpg", titled: false, status: "available",
    short: "Package local advertising inventory into a repeatable direct-mail model.",
    details: "A framework for finding local businesses, structuring offers, selling shared advertising space and building recurring revenue.",
    inside: ["How shared direct-mail works", "Structuring and pricing ad spots", "Selling to local businesses", "Print, mail and repeat cycles"] },

  { n: "05", slug: "personal-credit", title: "Personal Credit Blueprint", cat: "credit", tag: "Credit", image: "assets/05.jpg", titled: true, status: "available",
    short: "Understand the foundations behind stronger personal credit.",
    details: "Educational guidance on credit reports, utilization, payment history, disputes, applications and responsible credit management.",
    inside: ["Reading your credit reports", "Utilization and payment history", "Disputes and documentation", "Responsible application strategy"] },

  { n: "06", slug: "business-credit", title: "Business Credit & Funding Blueprint", cat: "credit", tag: "Capital", image: "assets/06-cover.jpg", titled: true, status: "available", page: "business-credit-blueprint.html",
    short: "Build business credit. Prepare your business for funding.",
    details: "OG Money Glitch Series · Frequency Glitch™ No. 001. A 39-page field manual in four phases: Structure, Establish, Build and Access. It comes with a Vendor Vault of tiered vendors, lenders, grants and tools, plus a fill-in Business Credit Journal.",
    inside: ["Phase 01–04: Structure, Establish, Build, Access", "The tier ladder and the PAYDEX clock", "Vendor Vault: tiered vendors, lenders, grants and tools", "Business Credit Journal: checklist, trackers and score log"] },

  { n: "07", slug: "living-trust", title: "Living Trust Blueprint", cat: "legacy", tag: "Legacy", image: "assets/07.jpg", titled: true, status: "available",
    short: "Understand the fundamentals of organizing and protecting assets.",
    details: "Educational information about living trusts, asset organization and questions to discuss with a qualified estate-planning professional.",
    inside: ["What a living trust is (and isn't)", "Organizing and titling assets", "Roles: grantor, trustee, beneficiary", "Questions for an estate-planning professional"] },

  { n: "08", slug: "family-first-wealth", title: "Family First Wealth Building Blueprint", cat: "legacy", tag: "Legacy", image: "assets/08.jpg", titled: true, status: "available",
    short: "Build family financial systems around long-term ownership and continuity.",
    details: "A framework for family financial organization, asset-building habits, protection, long-term planning and intergenerational thinking.",
    inside: ["Family financial organization", "Asset-building habits", "Protection and planning", "Intergenerational thinking"] },

  { n: "09", slug: "clothes-reselling", title: "Clothes Reselling Blueprint", cat: "income", tag: "Resale", image: "assets/09.jpg", titled: true, status: "available",
    short: "Source, price, market and resell apparel with a repeatable workflow.",
    details: "A practical resale framework covering sourcing, authentication considerations, pricing, listings, fulfillment and repeatable sourcing systems.",
    inside: ["Sourcing channels", "Authentication considerations", "Pricing and listings that sell", "Fulfillment and repeatable systems"] },

  { n: "10", slug: "car-rental", title: "The Complete Car Rental Business Blueprint", cat: "acquisition", tag: "Acquisition", image: "assets/10-cover.jpg", cover: "assets/10-cover.jpg", page: "car-rental-blueprint.html", titled: true, status: "available",
    short: "From your first vehicle to a systemized rental fleet.",
    details: "Prestige Motion Case Study Edition. A 40-page operating guide in five stages (Validate, Launch, Operate, Optimize, Expand) and twelve chapters, with 8 SOPs, 6 worksheets, a launch checklist and a 90-day plan.",
    inside: ["Business model, setup and the insurance gate", "First vehicle, pricing and unit economics", "Booking, protection, pickup and return", "Cash, maintenance and the second-vehicle gate"] },

  { n: "11", slug: "self-storage", title: "Self Storage Blueprint", cat: "acquisition", tag: "Asset", image: "assets/11.jpg", titled: true, status: "available",
    short: "Understand the operating model behind storage assets.",
    details: "Explore site selection, underwriting concepts, operations, occupancy, pricing and acquisition considerations for self-storage.",
    inside: ["Site selection", "Underwriting concepts", "Occupancy and pricing", "Acquisition considerations"] },

  { n: "12", slug: "print-shop", title: "Print Shop Blueprint", cat: "acquisition", tag: "Operations", image: "assets/12.jpg", titled: true, status: "available",
    short: "Build a productized print and customization business.",
    details: "Equipment planning, product selection, workflow, pricing, customer acquisition and operating systems for a print shop.",
    inside: ["Equipment planning", "Product mix and pricing", "Production workflow", "Customer acquisition"] },

  { n: "13", slug: "smoke-shop", title: "Smoke Shop Blueprint", cat: "acquisition", tag: "Retail", image: "assets/13.jpg", titled: true, status: "available",
    short: "Plan a compliant specialty retail operation.",
    details: "A high-level business framework covering location, merchandising, operations, customer experience and compliance planning. Laws vary by jurisdiction.",
    inside: ["Location and lease considerations", "Merchandising", "Operations and customer experience", "Jurisdiction-specific compliance planning"] },

  { n: "14", slug: "dispensary", title: "Dispensary Blueprint", cat: "acquisition", tag: "Regulated", image: "assets/14.jpg", titled: true, status: "soon",
    short: "Understand the architecture of regulated cannabis retail.",
    details: "A high-level framework for evaluating regulated cannabis retail: licensing, compliance, capital, location, operations and customer experience. Follow all applicable laws.",
    inside: ["Licensing landscape", "Compliance and capital", "Location and operations", "Customer experience"] },

  { n: "15", slug: "amazon-fba", title: "Amazon FBA Blueprint", cat: "income", tag: "Amazon FBA", image: "assets/15.jpg", titled: true, status: "available",
    short: "Build a product research and fulfillment system for Amazon.",
    details: "A framework for product research, supplier evaluation, Amazon eligibility, listing economics, fulfillment and scaling — without promising guaranteed profit.",
    inside: ["Product research", "Supplier evaluation", "Listing economics", "Fulfillment and scaling"] },

  { n: "16", slug: "tufting", title: "Tufting Blueprint", cat: "creative", tag: "Creative", image: "assets/16.jpg", titled: true, status: "available",
    short: "Turn custom rugs into a creative product business.",
    details: "Learn the business side of tufting: equipment planning, design workflow, pricing, production, content, custom orders and scaling.",
    inside: ["Equipment planning", "Design workflow and production", "Pricing custom orders", "Content and scaling"] }
];

window.AFA_BUNDLES = [
  { key: "builder", name: "Builder Pack", serial: "PACK 01", line: "Income, business & creative models",
    includes: ["01", "03", "04", "09", "15", "16"] },
  { key: "capital", name: "Capital Pack", serial: "PACK 02", line: "Credit, capital & protection",
    includes: ["05", "06", "07", "08"] },
  { key: "acquisition", name: "Acquisition Pack", serial: "PACK 03", line: "Assets & operating businesses",
    includes: ["02", "10", "11", "12", "13", "14"] },
  { key: "vault", name: "Complete Frequency", serial: "THE GENERAL'S VAULT", line: "Every blueprint + future releases",
    includes: "all", featured: true }
];
