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
  address: "Solitaire Business Hub, Kalyani Nagar, Pune, Maharashtra 411006",
  hours: "Monday–Saturday, 9:00 AM–6:00 PM",
  formEndpoint: "",
  pages: [
    { id: "about", label: "About", href: "/about.html", note: "One group, many strengths", image: "exec-office", nav: true },
    { id: "businesses", label: "Businesses", href: "/businesses.html", note: "From the first plot to the final guest", image: "bronze-wave", nav: true },
    { id: "engage", label: "How we work", href: "/engage.html", note: "Four stages, in order", image: "sketch-construction", nav: true },
    { id: "projects", label: "Projects", href: "/projects.html", note: "Published as each one is verified", image: "ca-roads", nav: true },
    { id: "responsibility", label: "Responsibility", href: "/responsibility.html", note: "Build as if you will keep it", image: "ca-landscaped" },
    { id: "careers", label: "Careers", href: "/careers.html", note: "Many trades, one standard", image: "office-light" },
    { id: "contact", label: "Contact", href: "/contact.html", note: "The door is open", image: "jd-wall", nav: true }
  ]
};

export const bizHref = (b) => `/businesses/${b.id}.html`;

export const businesses = [
  {
    id: "land-development", n: "01", name: "Land Development", group: "Built environment", line: "Everything starts with ground.",
    short: "Secures and prepares the ground the rest is built on.",
    copy: "We identify, acquire and develop land with clear titles and well-planned layouts, ready for residential, commercial or mixed use.",
    scope: ["Site identification", "Land assembly", "Layout & infrastructure"],
    bring: "A plot of land, or the search for one",
    homeImg: "land-home", img: "ca-roads", thumb: "ca-plots",
    alt: "Concrete internal roads lined with palms and marked plots at Chintamani Ashray"
  },
  {
    id: "real-estate", n: "02", name: "Real Estate", group: "Built environment", line: "Addresses worth keeping.",
    short: "Turns prepared land into homes and commercial addresses.",
    copy: "Buy, sell or invest in residential and commercial property with transparent guidance from enquiry to registration.",
    scope: ["Residential", "Commercial", "Sales & leasing"],
    bring: "Homes or commercial space to plan, sell or let",
    homeImg: "realestate-home", img: "realestate", thumb: "realestate-w",
    alt: "Contemporary residential interior in natural light"
  },
  {
    id: "construction", n: "03", name: "Construction", group: "Built environment", line: "Drawn once. Built properly.",
    short: "Raises the structure, floor by floor.",
    copy: "Quality-driven construction for homes, commercial spaces and infrastructure, delivered on schedule and to specification.",
    scope: ["Building works", "Civil & structural", "Fit-out & finishing"],
    bring: "Drawings that need to become a building",
    homeImg: "construction-home", img: "construction", thumb: "construction-w",
    alt: "Architectural drawings being marked up on a desk"
  },
  {
    id: "investment", n: "04", name: "Investment", group: "Trade & services", line: "Capital with patience.",
    short: "Funds the work and holds what lasts.",
    copy: "Carefully selected opportunities backed by research and a focus on steady, long-term growth.",
    scope: ["Opportunity appraisal", "Structured participation", "Long-hold assets"],
    bring: "Capital to place, or a project that needs it",
    homeImg: "investment-home", img: "investment", thumb: "investment-w",
    alt: "Glass office towers seen from below"
  },
  {
    id: "import-export", n: "05", name: "Import & Export", group: "Trade & services", line: "Goods across borders.",
    short: "Moves materials and merchandise between markets.",
    copy: "Reliable sourcing and trade of goods, with proper documentation, quality checks and on-time logistics.",
    scope: ["Sourcing", "Freight & clearance", "Distribution"],
    bring: "Goods or materials to move between markets",
    homeImg: "trade-home", img: "trade", thumb: "trade-w",
    alt: "Aerial view of shipping containers in a port"
  },
  {
    id: "hotels-resorts", n: "06", name: "Hotels & Resorts", group: "Built environment", line: "The art of arrival.",
    short: "Opens the doors and looks after the guest.",
    copy: "Comfortable stays and warm hospitality for business and leisure travellers.",
    scope: ["Hotels", "Resorts", "Guest operations"],
    bring: "A hotel, resort or guest experience to run",
    homeImg: "resort-home", img: "resort", thumb: "resort-w",
    alt: "Resort pool deck with loungers beside timber villas"
  },
  {
    id: "marketing-services", n: "07", name: "Marketing Services", group: "Trade & services", line: "Make it known.",
    short: "Gives every project a name and a voice.",
    copy: "Branding, digital marketing and promotion that help businesses get seen and get results.",
    scope: ["Brand & positioning", "Campaigns", "Launches"],
    bring: "A project, place or launch to make known",
    homeImg: "marketing-home", img: "ca-sales", thumb: "marketing-w",
    alt: "Branded red sales-office hoarding for the Chintamani Ashray plotted development"
  }
];

export const stages = [
  { n: "01", verb: "Read", name: "Appraise", copy: "We study the land, the market and the numbers, then tell you honestly whether the idea works and what it will take.", tags: ["Site visit", "Market read", "First numbers"] },
  { n: "02", verb: "Commit", name: "Plan", copy: "We agree on design, budget, timeline and approvals in writing, so everyone knows what to expect.", tags: ["Scope in writing", "Budget", "Programme"] },
  { n: "03", verb: "Build", name: "Deliver", copy: "Our teams build and manage the project with regular progress updates and quality checks at each milestone.", tags: ["People", "Materials", "Approvals", "Site"] },
  { n: "04", verb: "Stay", name: "Operate", copy: "After handover we can manage, lease, market or run the property, so the value keeps growing.", tags: ["Handover", "Operation", "Maintenance"] }
];

export const rules = [
  { tag: "Why us", title: "One point of contact.", copy: "One team to deal with, from the first plot to the final handover." },
  { tag: "Why us", title: "Joined-up delivery.", copy: "Our businesses support each other, which saves time and avoids handover delays." },
  { tag: "Why us", title: "Clear communication.", copy: "Plain language, written agreements and regular updates." },
  { tag: "Why us", title: "Long-term thinking.", copy: "We build for lasting value, not quick wins." }
];

export const home = {
  hero: {
    eyebrow: "Joseph Dsouza Corp — Business beyond boundaries",
    lede: "JD CORP is a diversified group building value across land, property, construction, trade, hospitality and investment. Every business shares one standard: quality, transparency and long-term partnership.",
    meta: [{ k: "Businesses", v: "07+" }, { k: "Groups", v: "02" }, { k: "Table", v: "01" }]
  },
  strip: [
    { k: "Diversified", v: "Multiple industries, one group." },
    { k: "Dependable", v: "Clear processes and honest communication." },
    { k: "Growth-focused", v: "We build for the long term, with our partners and our communities." }
  ],
  threshold: {
    eyebrow: "The house view",
    statement: "Most groups collect businesses. We built one house, with every trade at one table.",
    body: "Founded in Pune in 2026, JD CORP brings land, construction, investment, trade, hospitality and marketing together under one roof, so every project has one team, one standard and one point of accountability."
  },
  walk: [
    { kicker: "01 / The arrival", title: "Every business.", accent: "One floor.", copy: "Land, building, capital, trade and guests, all decided on the same floor." },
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
    copy: "Have a plot, a project or a partnership in mind? Let's talk."
  }
};

export const about = {
  hero: { eyebrow: "About JD CORP", title: "One group.", accent: "Many strengths.", lede: "JD CORP is a diversified business group built around one idea: when land, construction, capital, trade, hospitality and marketing work together, projects move faster and clients deal with one accountable partner instead of many." },
  brief: {
    eyebrow: "Our story",
    title: "Built to",
    accent: "join things up.",
    paras: [
      "JD CORP was founded in Pune in 2026 with a clear idea: business should not stop at boundaries.",
      "Too often, a single project means dealing with many separate parties: one for the land, another for the approvals, another for construction, another for financing, and yet another for marketing. Each handover adds delay, cost and confusion. We set out to change that.",
      "From our base in Pune, we launched JD CORP in 2026 as a group of businesses working together: land development, real estate, construction, investment, import and export, hotels and resorts, and marketing services. Each business has its own expertise, but all of them work as one team with one standard.",
      "Our first project, Chintamani Ashray, a residential and commercial plotting project on Kesnand Road, Lonikand, shows how we work: careful appraisal, clear planning, disciplined delivery and long-term thinking.",
      "As we grow, we keep adding ventures where we can create real value. Our promise to clients and partners stays the same: one accountable partner, honest communication, and work we are proud to put our name to."
    ],
    groups: [
      { k: "Built environment", v: "Land Development · Real Estate · Construction · Hotels & Resorts" },
      { k: "Trade & services", v: "Investment · Import & Export · Marketing Services" },
      { k: "Mission", v: "To deliver dependable, high-quality work across every sector we serve, and to create lasting value for our clients, partners and communities." },
      { k: "Vision", v: "To be a respected, forward-looking business group known for integrity, clarity and long-term value." },
      { k: "Values", v: "Integrity. Quality. Transparency. Partnership." }
    ]
  },
  chain: { eyebrow: "The chain", title: "Land to guest.", accent: "In one line.", copy: "Each business hands clean work to the next. Every project travels down the line in the same order." },
  purpose: { eyebrow: "Purpose", quote: "Take the long way", accent: "when it is the right way." },
  rules: { eyebrow: "Why work with us", title: "One team.", accent: "One standard.", copy: "The reasons clients stay with the group, from the first plot to the final handover." },
  directory: { eyebrow: "The directory", title: "Every business.", accent: "One address.", copy: "Each entry opens what that business does, what it covers and where your enquiry should begin." }
};

export const businessesPage = {
  hero: { eyebrow: "The businesses", title: "Our businesses.", accent: "One address.", lede: "One group, many strengths. Here is what each business does and how it supports the others." },
  finder: { eyebrow: "Where to begin", title: "What are you", accent: "bringing?", copy: "Start with what you have, whether that's a plot, drawings, capital, goods or a project to launch, and we'll show you which door it enters through." },
  close: { eyebrow: "One conversation", title: "Bring us the brief.", accent: "We will seat it.", copy: "Not sure which business fits your need? Tell us what you have in mind and we will point you to the right team." }
};

export const engagePage = {
  hero: { eyebrow: "How we work", title: "From brief to", accent: "building.", lede: "Every project we take on follows the same four stages. No shortcuts, and no surprises." },
  sequence: { eyebrow: "The sequence", title: "Four stages.", accent: "No shortcuts.", note: "Scope is agreed project by project. This page describes how we work, not a fixed list of services or prices." },
  table: { eyebrow: "One table", title: "One brief.", accent: "Every desk.", copy: "A single project can need land, a builder, funding, imported materials, an operator and a launch. With JD CORP that is one conversation." },
  start: { eyebrow: "Where to start", title: "Start with the business", accent: "you need.", copy: "Three to start with. The rest are one click away." },
  close: { eyebrow: "The first step", title: "A site, a project", accent: "or a problem.", copy: "Ready to start with stage one? Tell us about your plot or project.", label: "Start a Conversation" }
};

export const projectsPage = {
  hero: { eyebrow: "Projects / Chintamani Ashray", title: "Plots, roads,", accent: "planting.", lede: "A selection of our work. Each project is added once its details are confirmed." },
  overview: {
    eyebrow: "The project",
    title: "Ground prepared.",
    accent: "Plots made ready.",
    copy: "Chintamani Ashray is a completed plotting project at Post Lonikand on Kesnand Road, near Ramchandra College of Engineering. It offered plots for both residential and commercial use, giving buyers the flexibility to build a home, set up a business or hold the land as an investment. The project followed JD CORP's four-stage approach of appraising, planning, delivering and operating, with clear documentation and transparent guidance from enquiry to registration.",
    facts: [{ k: "Type", v: "Residential & Commercial Plotting" }, { k: "Status", v: "Completed" }, { k: "Location", v: "Kesnand Road, Lonikand, Pune" }]
  },
  gallery: [
    { img: "ca-roads", n: "01", t: "Internal roads and planting", alt: "Concrete internal roads lined with palms, streetlights and marked plots" },
    { img: "ca-plots", n: "02", t: "Marked plots, hill views", alt: "Plots marked with red-capped boundary posts, with a hill on the horizon" },
    { img: "ca-landscaped", n: "03", t: "Planted road edges", alt: "Concrete road edged with planting beside marked plots" },
    { img: "ca-markers", n: "04", t: "Numbered, measured plots", alt: "Numbered plot signboards on prepared ground" },
    { img: "ca-sales", n: "05", t: "The sales office on site", alt: "Branded red sales-office hoarding for Chintamani Ashray" }
  ],
  plan: { eyebrow: "The layout", title: "Roads first.", accent: "Then plots.", copy: "An illustrative reading of how a plotted layout comes together: the spine roads are laid, the plots are measured off them, planting softens the edges and the sales office anchors the centre. Hover or tap a plot." },
  next: { eyebrow: "More to come", title: "Published as each one", accent: "is verified.", copy: "More projects will be added here as they are verified." }
};

export const contactPage = {
  hero: { eyebrow: "Contact", title: "Let's start a", accent: "conversation.", lede: "Whether you are looking for a plot, planning a project, exploring an investment or a partnership, or just have a question, tell us a little and the right team will get back to you shortly." },
  interests: ["Land Development", "Real Estate", "Construction", "Investment", "Import & Export", "Hotels & Resorts", "Marketing Services", "Other", "Careers", "Media"],
  faq: [
    { q: "Which business should I write to?", a: "You don't need to choose. Write to the group and tell us what you're bringing (a plot, drawings, capital, goods or a project to launch), and we route the enquiry to the right desk." },
    { q: "Can I discuss more than one business at once?", a: "Yes, that's the point of the group. A single project often needs land, construction, capital and a launch, and one conversation can cover all of it." },
    { q: "Do you take on small enquiries?", a: "We would rather hear a small, clear enquiry than a large, vague one. Tell us plainly what you have and what you want, and we'll tell you plainly whether it fits." },
    { q: "What happens after I get in touch?", a: "The team that handles new enquiries reads it, works out which desks it involves, and replies with an honest view of whether and how we can help." }
  ]
};
