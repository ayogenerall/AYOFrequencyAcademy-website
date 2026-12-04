/* ==========================================================================
   BLUEPRINT LIBRARY DATA
   Order follows the official blueprint order (01–24).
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
    inside: ["Equipment planning", "Design workflow and production", "Pricing custom orders", "Content and scaling"] },

  { n: "17", slug: "liquidation-reselling", title: "Liquidation & Reselling Blueprint", cat: "income", tag: "Wholesale & Reselling", image: "assets/17.jpg", titled: false, status: "soon",
    short: "Buy liquidation inventory right and resell it for profit.",
    details: "How liquidation inventory moves: sourcing returns and overstock, reading manifests, condition grading, landed cost, resale channels, storage and cash cycles.",
    inside: ["Sourcing pallets, lots and truckloads", "Manifests, grading and landed cost", "Resale channels and pricing", "Storage, cash flow and scaling"] },

  { n: "18", slug: "phone-charging-station", title: "Phone Charging Station Business Blueprint", cat: "business", tag: "Vending & Automation", image: "assets/18.jpg", titled: false, status: "soon",
    short: "Place charging kiosks where people need power most.",
    details: "A framework for a phone charging station route: equipment options, location agreements, host revenue share, pricing models, maintenance and scaling across venues.",
    inside: ["Kiosk and equipment options", "Locations and host agreements", "Pricing and revenue models", "Maintenance and route scaling"] },

  { n: "19", slug: "car-wrap", title: "Car Wrap Business Startup Blueprint", cat: "business", tag: "Automotive", image: "assets/19.jpg", titled: false, status: "soon",
    short: "Start a vinyl wrap shop for personal and fleet vehicles.",
    details: "Startup planning for a car wrap business: services and materials, workspace and equipment, quoting, design workflow, fleet and commercial clients, and quality control.",
    inside: ["Services, film and materials", "Workspace and equipment", "Quoting and design workflow", "Fleet clients and growth"] },

  { n: "20", slug: "business-vehicle-financing", title: "Business Vehicle Financing Blueprint", cat: "credit", tag: "Automotive & Finance", image: "assets/20.jpg", titled: false, status: "soon",
    short: "Finance vehicles in your business's name, the right way.",
    details: "How businesses finance vehicles: loan vs. lease, commercial and fleet programs, what lenders review, personal guarantees, insurance and title, and keeping payments sustainable.",
    inside: ["Loan, lease and fleet options", "What lenders review", "Guarantees, title and insurance", "Payment math and cash flow"] },

  { n: "21", slug: "franchise-ownership", title: "Franchise Ownership Blueprint", cat: "acquisition", tag: "Business Ownership", image: "assets/21.jpg", titled: false, status: "soon",
    short: "Evaluate, fund and run a franchise with your eyes open.",
    details: "A buyer's framework for franchising: comparing brands, reading the Franchise Disclosure Document, total investment and fees, funding, territory, training and exit.",
    inside: ["Choosing and comparing brands", "Reading the FDD and agreement", "Investment, fees and funding", "Opening, operating and exit"] },

  { n: "22", slug: "truck-parking-lot", title: "Truck Parking Lot Business Blueprint", cat: "acquisition", tag: "Real Estate & Infrastructure", image: "assets/22.jpg", titled: false, status: "soon",
    short: "Turn land into secure parking for trucks and trailers.",
    details: "How truck parking works as a real estate business: site selection, zoning and permits, lot preparation, security, pricing, booking and tenant management.",
    inside: ["Site selection and demand", "Zoning, permits and lot prep", "Security, pricing and booking", "Operations and expansion"] },

  { n: "23", slug: "crypto-atm-network", title: "Crypto ATM Network Blueprint", cat: "acquisition", tag: "Cryptocurrency & Finance", image: "assets/23.jpg", titled: false, status: "soon",
    short: "Understand what it takes to build a crypto ATM network.",
    details: "A high-level framework for crypto ATM operations: money-transmission licensing and compliance, machines and software, locations, liquidity, fees, fraud prevention and risk. Follow all applicable laws.",
    inside: ["Licensing and compliance landscape", "Machines, software and liquidity", "Locations and host agreements", "Fees, fraud prevention and risk"] },

  { n: "24", slug: "car-dealer-license-auction-access", title: "Car Dealer License & Auction Access Blueprint", cat: "acquisition", tag: "Automotive & Licensing", image: "assets/24.jpg", titled: false, status: "soon",
    short: "Get licensed to buy at dealer-only auctions and resell vehicles.",
    details: "How independent dealer licensing and auction access work: state license types and requirements, bonds and insurance, lot and office rules, auction registration, buying strategy, title work and compliant resale.",
    inside: ["Dealer license types and state requirements", "Bonds, insurance and location rules", "Auction access and buying strategy", "Titles, reconditioning and compliant resale"] }
];

window.AFA_BUNDLES = [
  { key: "builder", name: "Builder Pack", serial: "PACK 01", line: "Income, business & creative models",
    includes: ["01", "03", "04", "09", "15", "16", "17", "18", "19"] },
  { key: "capital", name: "Capital Pack", serial: "PACK 02", line: "Credit, capital & protection",
    includes: ["05", "06", "07", "08", "20"] },
  { key: "acquisition", name: "Acquisition Pack", serial: "PACK 03", line: "Assets & operating businesses",
    includes: ["02", "10", "11", "12", "13", "14", "21", "22", "23", "24"] },
  { key: "vault", name: "Complete Frequency", serial: "THE GENERAL'S VAULT", line: "Every blueprint + future releases",
    includes: "all", featured: true }
];
