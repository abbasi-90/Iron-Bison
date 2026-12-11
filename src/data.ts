import {
  logo,
  hero_kitchen as hero,
  image_1 as basement,
  newman,
  outdoor_kitchen as outdoor,
  structural,
  deck,
  bathroom,
  addition,
  thurn as kitchen,
} from "./assets-inline";

export const IMG = {
  logo,
  hero,
  basement,
  newman,
  outdoor,
  structural,
  deck,
  bathroom,
  addition,
  kitchen,
};

export const CONTACT = {
  email: "hello@ibcbuilds.com",
  phone: "303-875-6656",
  region: "Serving the Denver Metro & Front Range",
};

export const SLIDES = [
  { title: "Class A Licensed\nDesign-Build", label: "Why Iron Bison", href: "#why", thumb: "Class A Licensed Design-Build Contractor", img: IMG.hero },
  { title: "Residential Remodeling\nCommercial TI", label: "Our Services", href: "#services", thumb: "Residential Remodeling & Commercial TI", img: IMG.structural },
  { title: "Outdoor Living,\nBuilt Right", label: "Our Process", href: "#process", thumb: "Outdoor Living", img: IMG.deck },
];

export const SERVICES = [
  { name: "Bathroom Remodeling", img: IMG.bathroom, c: "#5b4632", c2: "#e0b25a", desc: "Custom bathroom renovations designed for comfort, durability, and everyday luxury. We manage layout design, waterproofing, tile installation, and high-quality finishes." },
  { name: "Kitchen Remodeling", img: IMG.kitchen, c: "#3d3a2c", c2: "#d9a521", desc: "Custom kitchens designed for functionality, durability, and modern living. We handle layout planning, material selection, and construction to deliver a seamless renovation." },
  { name: "Basement Finishing", img: IMG.basement, c: "#6b5236", c2: "#e6c27a", desc: "Professional basement finishing designed to create functional living space such as guest suites, entertainment areas, home gyms, and offices." },
  { name: "Home Additions", img: IMG.addition, c: "#2f3a33", c2: "#c4d19a", desc: "Thoughtfully designed home additions that expand your living space while blending seamlessly with your existing home’s architecture." },
  { name: "Decks & Covered Patios", img: IMG.deck, c: "#6a3f22", c2: "#f0a35a", desc: "Custom decks, pergolas, and covered outdoor living structures designed for Colorado’s climate." },
  { name: "Outdoor Living Spaces", img: IMG.outdoor, c: "#27403a", c2: "#9fd1b0", desc: "Outdoor kitchens, fire features, seating areas, and fully integrated backyard living environments." },
];

export const STEPS = [
  { t: "Initial Consultation", d: "Phone or Zoom call to understand your goals, scope, budget, and timeline." },
  { t: "On-Site Evaluation", d: "Detailed walkthrough, measurements, and feasibility review of your space." },
  { t: "Design & Planning", d: "Drawings, selections, and a clearly defined scope aligned with your budget." },
  { t: "Build & Project Management", d: "Dedicated oversight, scheduling, communication, and final walkthrough." },
];

export const WHY = [
  { t: "Licensed & Insured", d: "Properly licensed and fully insured, meeting all local permitting and code requirements." },
  { t: "Design-Build Expertise", d: "One team from design through construction—keeping your project organized, efficient, and on track." },
  { t: "Clear Communication", d: "Transparent proposals, detailed planning, and consistent updates so you always know what’s happening." },
  { t: "Quality Craftsmanship", d: "Built by experienced trades using proven materials for lasting, high-quality results." },
];

export const TOWNS = ["Centennial", "Greenwood Village", "Cherry Hills Village", "Lone Tree", "Highlands Ranch", "Littleton"];

export const GALLERY = [IMG.hero, IMG.bathroom, IMG.deck, IMG.addition, IMG.outdoor, IMG.kitchen, IMG.structural, IMG.basement];
