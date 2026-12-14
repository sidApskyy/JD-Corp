import { businesses } from "./src/content.js";

export const SITE_URL = process.env.SITE_URL || "https://jd-corp.onrender.com";

export const pages = [
  { file: "index.html", path: "/", script: "home", title: "JD CORP — Land to Landmark, Under One Roof", description: "JD CORP is one group of seven businesses: Land Development, Real Estate, Construction, Investment, Import & Export, Hotels & Resorts and Marketing Services." },
  { file: "about.html", path: "/about.html", script: "about", title: "About — JD CORP", description: "One group, seven working parts. How JD CORP joins land, construction, capital, supply, operations and marketing under one roof." },
  { file: "businesses.html", path: "/businesses.html", script: "businesses", title: "The Seven Businesses — JD CORP", description: "Land Development, Real Estate, Construction, Investment, Import & Export, Hotels & Resorts and Marketing Services: what each JD CORP business does." },
  ...businesses.map((b) => ({ file: `businesses/${b.id}.html`, path: `/businesses/${b.id}.html`, script: "business", business: b.id, image: b.img, title: `${b.name} — JD CORP`, description: `${b.line} ${b.copy}` })),
  { file: "engage.html", path: "/engage.html", script: "engage", title: "How We Engage — JD CORP", description: "Appraise, Plan, Deliver, Operate. Four stages, no shortcuts: how JD CORP turns a brief into a building." },
  { file: "projects.html", path: "/projects.html", script: "projects", title: "Projects — JD CORP", description: "Chintamani Ashray and other JD CORP projects, published as each one is verified." },
  { file: "responsibility.html", path: "/responsibility.html", script: "responsibility", title: "Responsibility — JD CORP", description: "Build as if you will keep it. How JD CORP treats land, people, partners and the places it leaves behind." },
  { file: "careers.html", path: "/careers.html", script: "careers", title: "Careers — JD CORP", description: "Seven trades, one standard. Work across land, building, capital, trade, hospitality and marketing at JD CORP." },
  { file: "contact.html", path: "/contact.html", script: "contact", title: "Contact — JD CORP", description: "A plot, a project, a partnership or a question. Start a conversation with JD CORP." },
  { file: "404.html", path: "/404.html", script: "notfound", title: "Page not found — JD CORP", description: "This door does not lead anywhere. Return to JD CORP.", noindex: true }
];
