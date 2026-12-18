import { businesses } from "./src/content.js";

export const SITE_URL = process.env.SITE_URL || "https://jd-corp.onrender.com";

export const pages = [
  { file: "index.html", path: "/", script: "home", title: "JD CORP — Business Beyond Boundaries", description: "JD CORP is a Pune-based business group with interests in land development, real estate, construction, investment, import & export, hospitality and marketing. One trusted partner across many industries." },
  { file: "about.html", path: "/about.html", script: "about", title: "About JD CORP — A Diversified Business Group in Pune", description: "JD CORP brings land, construction, capital, trade, hospitality and marketing together under one roof, so every project has one team and one standard." },
  { file: "businesses.html", path: "/businesses.html", script: "businesses", title: "Our Businesses — JD CORP", description: "Explore JD CORP's businesses: land development, real estate, construction, investment, import & export, hotels & resorts, marketing services and more." },
  ...businesses.map((b) => ({ file: `businesses/${b.id}.html`, path: `/businesses/${b.id}.html`, script: "business", business: b.id, image: b.img, title: `${b.name} — JD CORP`, description: `${b.line} ${b.copy}` })),
  { file: "engage.html", path: "/engage.html", script: "engage", title: "How We Work — JD CORP", description: "Our four-stage process, Appraise, Plan, Deliver and Operate, takes your idea from first conversation to a finished, working property." },
  { file: "projects.html", path: "/projects.html", script: "projects", title: "Projects — JD CORP", description: "See JD CORP's projects, including Chintamani Ashray, a completed residential and commercial plotting project on Kesnand Road, Lonikand, Pune." },
  { file: "responsibility.html", path: "/responsibility.html", script: "responsibility", title: "Responsibility — JD CORP", description: "Build as if you will keep it. How JD CORP treats land, people, partners and the places it leaves behind." },
  { file: "careers.html", path: "/careers.html", script: "careers", title: "Careers — JD CORP", description: "Many trades, one standard. Work across land, building, capital, trade, hospitality and marketing at JD CORP." },
  { file: "contact.html", path: "/contact.html", script: "contact", title: "Contact JD CORP — Let's Talk", description: "Planning a project, looking for a plot or exploring a partnership? Visit or contact JD CORP at Kalyani Nagar, Pune. Open Monday–Saturday, 9 AM–6 PM." },
  { file: "404.html", path: "/404.html", script: "notfound", title: "Page not found — JD CORP", description: "This door does not lead anywhere. Return to JD CORP.", noindex: true }
];
