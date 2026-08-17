export const IMG = {
  hero: "https://image.qwenlm.ai/generated-images/a826b436-970f-4a1b-88d4-62f4ab1dd979/_result.png",
  majlis: "https://image.qwenlm.ai/generated-images/0093ebc8-de9b-4787-8805-d6813b0540ce/_result.png",
  kitchen: "https://image.qwenlm.ai/generated-images/093a32a9-eda7-4fc0-be75-0ab8934d21d1/_result.png",
  wardrobe: "https://image.qwenlm.ai/generated-images/6a5d92cd-ba09-4d36-8e65-a7138ecdb1b8/_result.png",
  bath: "https://image.qwenlm.ai/generated-images/c3ac8ada-d5e4-4121-9761-15221e21b717/_result.png",
  craft: "https://image.qwenlm.ai/generated-images/c9f51972-77de-4a72-a052-2e2481ad7421/_result.png",
  villa: "https://image.qwenlm.ai/generated-images/a4924ae0-b6fd-4f1e-8771-e7fd10f7f750/_result.png",
};

export const CONTACT = {
  phone1: "+971 50 143 9869",
  phone1Href: "tel:+971501439869",
  phone2: "+971 55 390 9626",
  phone2Href: "tel:+971553909626",
  whatsapp: "https://wa.me/971501439869",
  email: "manziljamilservices@gmail.com",
  emailHref: "mailto:manziljamilservices@gmail.com",
  instagram: "https://www.instagram.com/manzil_jamil_technical/",
  instagramHandle: "@manzil_jamil_technical",
};

export const NAV_LINKS = [
  { label: "Studio", href: "#studio" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export type Service = {
  id: string;
  num: string;
  icon: "sofa" | "villa" | "kitchen" | "roller" | "bolt" | "blueprint";
  title: string;
  desc: string;
  tags: string[];
  tone: "coal" | "bark" | "umber" | "olivedeep" | "brassdark" | "inkline";
};

export const SERVICES: Service[] = [
  {
    id: "interiors",
    num: "01",
    icon: "sofa",
    title: "Interior Design & Styling",
    desc: "Full-room design from mood board to the last cushion — space planning, 3D visualisation, custom joinery drawings and soft furnishings curated for how you actually live.",
    tags: ["Space planning", "3D renders", "FF&E", "Lighting design"],
    tone: "bark",
  },
  {
    id: "renovation",
    num: "02",
    icon: "villa",
    title: "Villa Renovation & Remodeling",
    desc: "Structural modifications, extensions and complete villa transformations — taken from bare shell to a finished home, with municipality approvals handled for you.",
    tags: ["Structural works", "Extensions", "Full villa turnkey", "Approvals"],
    tone: "umber",
  },
  {
    id: "kitchens",
    num: "03",
    icon: "kitchen",
    title: "Modular Kitchens & Wardrobes",
    desc: "German-style modular kitchens, floor-to-ceiling glass wardrobes and vanities — factory-finished carcasses, soft-close hardware and smart storage engineered to the millimetre.",
    tags: ["Modular kitchens", "Glass wardrobes", "Walk-in closets", "Vanities"],
    tone: "olivedeep",
  },
  {
    id: "finishes",
    num: "04",
    icon: "roller",
    title: "Gypsum, Painting & Finishes",
    desc: "Shadow-line false ceilings, feature walls, wall panelling, premium paints and wallpapers — the finish layers that make a space feel expensive under soft light.",
    tags: ["Gypsum ceilings", "Wall panelling", "Premium paint", "Wallpaper"],
    tone: "coal",
  },
  {
    id: "mep",
    num: "05",
    icon: "bolt",
    title: "MEP Technical Services",
    desc: "Licensed electrical, plumbing and HVAC works — rewiring, concealed lighting circuits, AC ducting and smart-home controls, executed to DEWA standards.",
    tags: ["Electrical", "Plumbing", "HVAC", "Smart lighting"],
    tone: "brassdark",
  },
  {
    id: "turnkey",
    num: "06",
    icon: "blueprint",
    title: "Turnkey Project Management",
    desc: "One contract, one accountable team. We manage procurement, trades, site supervision and snagging — you collect the keys on the date we promised.",
    tags: ["Procurement", "Site supervision", "Snagging", "Handover"],
    tone: "inkline",
  },
];

export type Project = {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  img: string;
  scope: string;
};

export const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Al Barsha Villa Rebuild",
    category: "Full Renovation",
    location: "Al Barsha, Dubai",
    year: "2025",
    img: IMG.villa,
    scope: "Shell-to-key renovation of a 6-bedroom villa — new facade cladding, majlis extension, full MEP.",
  },
  {
    id: "p2",
    title: "Jumeirah Majlis",
    category: "Majlis & Living",
    location: "Jumeirah, Dubai",
    year: "2025",
    img: IMG.majlis,
    scope: "Modern Arabian majlis with walnut slat screens, arched niches and layered warm lighting.",
  },
  {
    id: "p3",
    title: "Marina Penthouse Kitchen",
    category: "Modular Kitchen",
    location: "Dubai Marina",
    year: "2024",
    img: IMG.kitchen,
    scope: "Fluted espresso joinery, honed stone island and brass detailing across a 42 sqm kitchen.",
  },
  {
    id: "p4",
    title: "Emirates Hills Dressing Suite",
    category: "Glass Wardrobes",
    location: "Emirates Hills",
    year: "2024",
    img: IMG.wardrobe,
    scope: "Floor-to-ceiling smoked-glass wardrobes with internal LED and a minimalist vanity counter.",
  },
  {
    id: "p5",
    title: "Mirdif Family Bathrooms",
    category: "Bathrooms",
    location: "Mirdif, Dubai",
    year: "2024",
    img: IMG.bath,
    scope: "Four bathrooms reclad in travertine with fluted vanities, brass fittings and cove lighting.",
  },
  {
    id: "p6",
    title: "Downtown Apartment Living",
    category: "Living Room",
    location: "Downtown Dubai",
    year: "2023",
    img: IMG.hero,
    scope: "Double-height living room with walnut panelling, boucle seating and a brass stair rail.",
  },
];

export const PROCESS = [
  {
    num: "01",
    title: "Consult & Site Visit",
    time: "Day 0–3",
    desc: "A free walk-through of your space. We listen first — how the home is used, what feels wrong, what the budget really is — then measure everything on the spot.",
  },
  {
    num: "02",
    title: "Design & 3D Visualisation",
    time: "Week 1–3",
    desc: "Layouts, material palettes and photoreal 3D renders. You approve every finish before a single wall is touched, with a fixed quotation attached.",
  },
  {
    num: "03",
    title: "Build & Supervise",
    time: "Week 3–12",
    desc: "Our own carpenters, painters and MEP team execute under a dedicated site engineer. Weekly photo updates, clean site, no surprise variations.",
  },
  {
    num: "04",
    title: "Style & Handover",
    time: "Final week",
    desc: "Deep clean, styling, snag list closed line-by-line with you — then keys handed over with a 12-month workmanship warranty.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "They rebuilt our villa while we lived abroad — weekly video walkthroughs, zero surprises, and we moved in on the exact date promised.",
    name: "Ahmed Al Mansoori",
    meta: "Villa renovation · Emirates Hills",
    rotate: "-2.5deg",
  },
  {
    quote:
      "The glass wardrobe is the first thing every guest comments on. Soft light, perfect seams — it looks like a boutique hotel.",
    name: "Priya Nair",
    meta: "Dressing suite · Jumeirah",
    rotate: "1.8deg",
  },
  {
    quote:
      "Three other contractors told us the kitchen layout couldn't work. Manzil's team redesigned it and gained us 40% more storage.",
    name: "Omar Siddiqui",
    meta: "Modular kitchen · Dubai Marina",
    rotate: "-1.6deg",
  },
  {
    quote:
      "From gypsum ceilings to the last coat of paint, the finishing is genuinely premium. Their site was cleaner than my office.",
    name: "Fatima Khan",
    meta: "Full apartment fit-out · Mirdif",
    rotate: "2.4deg",
  },
  {
    quote:
      "We hired them from Abu Dhabi for our majlis. Approvals, materials, supervision — everything handled. Worth every dirham.",
    name: "Sarah Thomas",
    meta: "Majlis & living · Yas Island, Abu Dhabi",
    rotate: "-2deg",
  },
];

export const STATS = [
  { value: 12, suffix: "+", label: "Years on tools" },
  { value: 240, suffix: "+", label: "Projects delivered" },
  { value: 2, suffix: "", label: "Emirates served" },
  { value: 98, suffix: "%", label: "On-time handovers" },
];

export const IG_POSTS = [
  { img: IMG.wardrobe, likes: "1,284", caption: "Glass wardrobes, soft-lit" },
  { img: IMG.majlis, likes: "976", caption: "Majlis with walnut screens" },
  { img: IMG.kitchen, likes: "1,102", caption: "Fluted kitchen in espresso" },
  { img: IMG.villa, likes: "2,341", caption: "Villa handover at dusk" },
  { img: IMG.bath, likes: "864", caption: "Travertine bathroom suite" },
  { img: IMG.craft, likes: "1,517", caption: "Craftsmen on site" },
];

export const MARQUEE_A = [
  "Villa Renovation",
  "Interior Fit-Out",
  "Modular Kitchens",
  "Glass Wardrobes",
  "Gypsum & Painting",
  "MEP Works",
  "Turnkey Handover",
];

export const MARQUEE_B = [
  "Dubai",
  "Abu Dhabi",
  "We Build Spaces",
  "Manzil Jamil",
  "Est. Technical Services",
];
