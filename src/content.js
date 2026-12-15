import { IMG_WIDTHS } from "./imgmanifest.js";
export const img = (name, w = 1280) => `/media/img/${name}-${w}.webp`;
export const srcset = (name) => (IMG_WIDTHS[name] || [640, 1280, 1920]).map((w) => `${img(name, w)} ${w}w`).join(", ");
export const avifset = (name) => (IMG_WIDTHS[name] || [640, 1280, 1920]).map((w) => `/media/img/${name}-${w}.avif ${w}w`).join(", ");
export const vid = (name, ext = "mp4") => `/media/${name}.${ext}`;

export const site = {
  brand: "JD CORP",
  legal: "Joseph Dsouza Corp",
  tagline: "Business beyond boundaries",
  email: "connect@jdcorp.com",
  formEndpoint: "",
  pages: [
    { id: "about", label: "About", href: "/about.html", note: "One group, seven working parts", image: "exec-office", nav: true },
    { id: "businesses", label: "Businesses", href: "/businesses.html", note: "From the first plot to the final guest", image: "bronze-wave", nav: true },
    { id: "engage", label: "How we engage", href: "/engage.html", note: "Four stages, in order", image: "sketch-construction", nav: true },
    { id: "projects", label: "Projects", href: "/projects.html", note: "Published as each one is verified", image: "ca-roads", nav: true },
    { id: "responsibility", label: "Responsibility", href: "/responsibility.html", note: "Build as if you will keep it", image: "ca-landscaped" },
    { id: "careers", label: "Careers", href: "/careers.html", note: "Seven trades, one standard", image: "office-light" },
    { id: "contact", label: "Contact", href: "/contact.html", note: "The door is open", image: "jd-wall", nav: true }
  ]
};

export const bizHref = (b) => `/businesses/${b.id}.html`;

export const businesses = [
  {
    id: "land-development", n: "01", name: "Land Development", group: "Built environment", line: "Everything starts with ground.",
    short: "Secures and prepares the ground the rest is built on.",
    copy: "We find, assemble and prepare land, with access, services and layout resolved, so a plot is ready to become a place.",
    scope: ["Site identification", "Land assembly", "Layout & infrastructure"],
    bring: "A plot of land, or the search for one",
    homeImg: "land-home", img: "ca-roads", thumb: "ca-plots",
    alt: "Concrete internal roads lined with palms and marked plots at Chintamani Ashray"
  },
  {
    id: "real-estate", n: "02", name: "Real Estate", group: "Built environment", line: "Addresses worth keeping.",
    short: "Turns prepared land into homes and commercial addresses.",
    copy: "Homes and commercial spaces planned around daily life, finished to hold their value long after handover.",
    scope: ["Residential", "Commercial", "Sales & leasing"],
    bring: "Homes or commercial space to plan, sell or let",
    homeImg: "realestate-home", img: "realestate", thumb: "realestate-w",
    alt: "Contemporary residential interior in natural light"
  },
  {
    id: "construction", n: "03", name: "Construction", group: "Built environment", line: "Drawn once. Built properly.",
    short: "Raises the structure, floor by floor.",
    copy: "We turn drawings into structure, with the sequencing, safety and finish a building is judged by.",
    scope: ["Building works", "Civil & structural", "Fit-out & finishing"],
    bring: "Drawings that need to become a building",
    homeImg: "construction-home", img: "construction", thumb: "construction-w",
    alt: "Architectural drawings being marked up on a desk"
  },
  {
    id: "investment", n: "04", name: "Investment", group: "Trade & services", line: "Capital with patience.",
    short: "Funds the work and holds what lasts.",
    copy: "We back opportunities we understand, size them carefully and stay with them through the cycle.",
    scope: ["Opportunity appraisal", "Structured participation", "Long-hold assets"],
    bring: "Capital to place, or a project that needs it",
    homeImg: "investment-home", img: "investment", thumb: "investment-w",
    alt: "Glass office towers seen from below"
  },
  {
    id: "import-export", n: "05", name: "Import & Export", group: "Trade & services", line: "Goods across borders.",
    short: "Moves materials and merchandise between markets.",
    copy: "We source, ship and clear goods between markets, keeping the paperwork in order and the timing on schedule.",
    scope: ["Sourcing", "Freight & clearance", "Distribution"],
    bring: "Goods or materials to move between markets",
    homeImg: "trade-home", img: "trade", thumb: "trade-w",
    alt: "Aerial view of shipping containers in a port"
  },
  {
    id: "hotels-resorts", n: "06", name: "Hotels & Resorts", group: "Built environment", line: "The art of arrival.",
    short: "Opens the doors and looks after the guest.",
    copy: "Hospitality runs on small things done well: the welcome, the room, the table and a reason to return.",
    scope: ["Hotels", "Resorts", "Guest operations"],
    bring: "A hotel, resort or guest experience to run",
    homeImg: "resort-home", img: "resort", thumb: "resort-w",
    alt: "Resort pool deck with loungers beside timber villas"
  },
  {
    id: "marketing-services", n: "07", name: "Marketing Services", group: "Trade & services", line: "Make it known.",
    short: "Gives every project a name and a voice.",
    copy: "Positioning, campaigns and launches that give a project a name people remember and a reason to visit.",
    scope: ["Brand & positioning", "Campaigns", "Launches"],
    bring: "A project, place or launch to make known",
    homeImg: "marketing-home", img: "ca-sales", thumb: "marketing-w",
    alt: "Branded red sales-office hoarding for the Chintamani Ashray plotted development"
  }
];

export const stages = [
  { n: "01", verb: "Read", name: "Appraise", copy: "We study the site, the market and the figures, then say plainly whether it works.", tags: ["Site visit", "Market read", "First numbers"] },
  { n: "02", verb: "Commit", name: "Plan", copy: "We fix the scope, budget and programme, and put all three in writing.", tags: ["Scope in writing", "Budget", "Programme"] },
  { n: "03", verb: "Build", name: "Deliver", copy: "We coordinate the people, materials and approvals the work depends on.", tags: ["People", "Materials", "Approvals", "Site"] },
  { n: "04", verb: "Stay", name: "Operate", copy: "We run, maintain and improve what has been built.", tags: ["Handover", "Operation", "Maintenance"] }
];

export const rules = [
  { tag: "Whole picture", title: "Decide with every desk in the room.", copy: "Land, build, finance, supply and operations weigh in before we commit, not after." },
  { tag: "Plain terms", title: "Say it simply. Write it down.", copy: "Scope, cost and timing in language anyone at the table can hold us to." },
  { tag: "Long hold", title: "Build what we would keep.", copy: "If we would not want to own it in twenty years, we should not build it today." }
];

export const home = {
  hero: {
    eyebrow: "Joseph Dsouza Corp — Business beyond boundaries",
    lineA: "Business beyond",
    lineB: "boundaries.",
    lede: "Land, real estate, construction, investment, trade, hospitality and marketing, all run from one house. The ground we secure becomes the place people arrive at.",
    meta: [{ k: "Businesses", v: "07" }, { k: "Groups", v: "02" }, { k: "Table", v: "01" }]
  },
  threshold: {
    eyebrow: "The house view",
    statement: "Most groups collect businesses. We built one house, with every trade at one table.",
    body: "A plot needs a plan. A plan needs a builder. A building needs capital, materials, guests and a story. JD CORP keeps all seven under one roof, so nothing gets lost between hand-offs and someone is always accountable."
  },
  walk: [
    { kicker: "01 / The arrival", title: "Seven businesses.", accent: "One floor.", copy: "Land, building, capital, trade and guests, all decided on the same floor." },
    { kicker: "02 / How we receive", title: "Every engagement", accent: "begins as a guest.", copy: "A conversation comes before any contract, and it happens in a room built for it." },
    { kicker: "03 / One table", title: "Every desk", accent: "in the room.", copy: "Land, build, finance, supply and operations weigh in before we commit to anything." },
    { kicker: "04 / What we keep", title: "Objects earned,", accent: "not bought.", copy: "Like the work itself, they stay because they were worth keeping." },
    { kicker: "05 / How we decide", title: "This is where", accent: "the weight sits.", copy: "Numbers, titles and drawings are weighed slowly and signed once." },
    { kicker: "06 / Where we listen", title: "Plain terms,", accent: "written down.", copy: "Scope, cost and timing are set out in language anyone at the table can hold us to." },
    { kicker: "07 / Why we stay", title: "The day ends.", accent: "The standard doesn’t.", copy: "The door closes when the work is done, not before." },
    { kicker: "08 / Beyond the window", title: "The city", accent: "we build for.", copy: "Every plot, building and guest out there is the reason the lights stay on in here." }
  ],
  interior: {
    eyebrow: "The executive floor",
    title: "Chosen once.",
    accent: "Kept for good.",
    copy: "Every piece in the office was chosen to be kept. The work is held to the same standard.",
    items: [
      { img: "office-desk", cap: "The desk", note: "Where the weight sits", alt: "Leather executive chair behind a polished walnut desk" },
      { img: "office-chess", cap: "The board", note: "Think three moves ahead", alt: "Bronze chess king and queen on a marble board" },
      { img: "office-lamp", cap: "The light", note: "Warm, never loud", alt: "Brass wall lamp glowing against walnut panelling" },
      { img: "office-bull", cap: "The bull", note: "Patience with conviction", alt: "Ivory sculpture of a bull in a lit walnut niche" },
      { img: "office-chair", cap: "The chair", note: "Every guest is seated", alt: "Executive office with a white chair and an illuminated world map" }
    ]
  },
  shelf: {
    eyebrow: "The shelf",
    title: "Three objects.",
    accent: "Three habits.",
    copy: "The things on our office shelves say more about how we work than a mission statement would. Hover or tap each one.",
    items: [
      { n: "01", object: "The compass", title: "Know the direction first.", copy: "Every project starts with where it is going and why. The route comes after.", x: 29, y: 35 },
      { n: "02", object: "The globe", title: "Look past the fence.", copy: "The better answer is often in another market, another discipline or another country.", x: 60.3, y: 59 },
      { n: "03", object: "The hourglass", title: "Respect the time it takes.", copy: "Good land, good buildings and good partners are not rushed. We plan in years, not quarters.", x: 35.6, y: 85 }
    ]
  },
  map: {
    eyebrow: "The map",
    title: "The map on our wall",
    accent: "is a working document.",
    copy: "Goods, capital and guests do not stop at a border, and the thinking behind them should not either.",
    points: [
      { k: "Trade", v: "Goods move to where they are needed." },
      { k: "Capital", v: "Money goes where it is understood." },
      { k: "Hospitality", v: "The door opens to whoever arrives." }
    ]
  },
  perspective: {
    quote: "Take the long way",
    accent: "when it is the right way.",
    note: "We plan in years, not quarters."
  },
  epilogue: {
    eyebrow: "Epilogue / The door is open",
    title: "Every landmark began as",
    accent: "a conversation.",
    copy: "Bring the plot, the plan or just the idea. We will tell you honestly where we can help."
  }
};

export const about = {
  hero: { eyebrow: "About JD CORP", title: "One group.", accent: "Seven working parts.", lede: "JD CORP runs on a simple idea: the businesses that create a place should sit at the same table." },
  brief: {
    eyebrow: "The group / In brief",
    title: "Built to",
    accent: "join things up.",
    paras: [
      "JD CORP is a corporate group working across seven fields: Land Development, Real Estate, Construction, Investment, Import & Export, Hotels & Resorts, and Marketing Services. Each is a business in its own right. Together they cover the whole life of a place, from the first survey to the guest at the door.",
      "That is the point of the group. When land, construction, capital, supply, operations and marketing answer to one office, decisions are quicker, hand-offs are cleaner and someone is always accountable."
    ],
    groups: [
      { k: "Built environment", v: "Land Development · Real Estate · Construction · Hotels & Resorts" },
      { k: "Trade & services", v: "Investment · Import & Export · Marketing Services" }
    ]
  },
  chain: { eyebrow: "The chain", title: "Land to guest.", accent: "In one line.", copy: "Each business hands clean work to the next. Every project travels down the line in the same order." },
  purpose: { eyebrow: "Purpose", quote: "Take the long way", accent: "when it is the right way." },
  rules: { eyebrow: "How we decide", title: "Three rules.", accent: "No exceptions.", copy: "They apply to a single plot and to the whole group alike." },
  directory: { eyebrow: "The directory", title: "Seven businesses.", accent: "One address.", copy: "Each entry opens what that business does, what it covers and where your enquiry should begin." }
};

export const businessesPage = {
  hero: { eyebrow: "The businesses", title: "Seven businesses.", accent: "One address.", lede: "From the first plot to the final guest: the seven businesses of JD CORP and what each one does." },
  finder: { eyebrow: "Where to begin", title: "What are you", accent: "bringing?", copy: "Start with what you have, whether that's a plot, drawings, capital, goods or a project to launch, and we'll show you which door it enters through." },
  close: { eyebrow: "One conversation", title: "Bring us the brief.", accent: "We will seat it.", copy: "A single project can need land, a builder, funding, materials, an operator and a launch. With JD CORP that is one table." }
};

export const engagePage = {
  hero: { eyebrow: "How we engage", title: "How we", accent: "engage.", lede: "Bring us a site, a project or a problem. This is the order we work in. Scroll, and watch a brief become a building." },
  sequence: { eyebrow: "The sequence", title: "Four stages.", accent: "No shortcuts.", note: "Scope is agreed project by project. This page describes how we work, not a fixed list of services or prices." },
  table: { eyebrow: "One table", title: "One brief.", accent: "Seven desks.", copy: "A single project can need land, a builder, funding, imported materials, an operator and a launch. With JD CORP that is one conversation." },
  start: { eyebrow: "Where to start", title: "Start with the business", accent: "you need.", copy: "Three of the seven. The rest are one click away." },
  close: { eyebrow: "The first step", title: "A site, a project", accent: "or a problem.", copy: "Tell us which of the three you are holding, and we will tell you honestly whether and how it works." }
};

export const projectsPage = {
  hero: { eyebrow: "Projects / Chintamani Ashray", title: "Plots, roads,", accent: "planting.", lede: "Published as each one is verified. First, a plotted development, photographed on site." },
  overview: {
    eyebrow: "The project",
    title: "Ground prepared.",
    accent: "Plots made ready.",
    copy: "Chintamani Ashray is a plotted development: internal concrete roads, planted edges, measured and numbered plots, and a branded sales office on site. It is the kind of work where land, real estate and marketing have to move as one.",
    facts: [{ k: "Type", v: "Plotted development" }, { k: "Status", v: "On site" }, { k: "Disciplines", v: "Land · Real estate · Marketing" }]
  },
  gallery: [
    { img: "ca-roads", n: "01", t: "Internal roads and planting", alt: "Concrete internal roads lined with palms, streetlights and marked plots" },
    { img: "ca-plots", n: "02", t: "Marked plots, hill views", alt: "Plots marked with red-capped boundary posts, with a hill on the horizon" },
    { img: "ca-landscaped", n: "03", t: "Planted road edges", alt: "Concrete road edged with planting beside marked plots" },
    { img: "ca-markers", n: "04", t: "Numbered, measured plots", alt: "Numbered plot signboards on prepared ground" },
    { img: "ca-sales", n: "05", t: "The sales office on site", alt: "Branded red sales-office hoarding for Chintamani Ashray" }
  ],
  plan: { eyebrow: "The layout", title: "Roads first.", accent: "Then plots.", copy: "An illustrative reading of how a plotted layout comes together: the spine roads are laid, the plots are measured off them, planting softens the edges and the sales office anchors the centre. Hover or tap a plot." },
  next: { eyebrow: "More to come", title: "Published as each one", accent: "is verified.", copy: "We add a project here only once its photographs, figures and our role in it have been checked." }
};

export const contactPage = {
  hero: { eyebrow: "Contact", title: "Start with", accent: "a conversation.", lede: "A plot, a project, a partnership or a question. Tell us what you have in mind." },
  topics: ["General enquiry", "Business opportunity", "Project enquiry", "Careers", "Media"],
  faq: [
    { q: "Which business should I write to?", a: "You don't need to choose. Write to the group and tell us what you're bringing (a plot, drawings, capital, goods or a project to launch), and we route the enquiry to the right desk." },
    { q: "Can I discuss more than one business at once?", a: "Yes, that's the point of the group. A single project often needs land, construction, capital and a launch, and one conversation can cover all of it." },
    { q: "Do you take on small enquiries?", a: "We would rather hear a small, clear enquiry than a large, vague one. Tell us plainly what you have and what you want, and we'll tell you plainly whether it fits." },
    { q: "What happens after I get in touch?", a: "The team that handles new enquiries reads it, works out which desks it involves, and replies with an honest view of whether and how we can help." }
  ]
};
