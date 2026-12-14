import type { IconType } from "react-icons";
import {
  SiReact,
  SiTypescript,
  SiGo,
  SiMongodb,
  SiThreedotjs,
  SiGit,
  SiGithub,
  SiExpo,
  SiGooglemaps,
  SiTailwindcss,
} from "react-icons/si";

export const CONTACT = {
  email: "haileyesuseyasu@gmail.com",
  github: "https://github.com/haile-paa",
  linkedin: "https://www.linkedin.com/in/haileyesus-404795264",
};

export const PROFILE = {
  name: "Haileyesus Eyasu",
  photo: "/images/haile.jpg",
  photoAlt: "Portrait of Haileyesus Eyasu",
  title: "Full-stack app and web developer",
  about: [
    "I design and build mobile apps and the web platforms behind them: React Native on the phone, Go and MongoDB on the server, and a site that explains each product.",
    "Every app here is live, made for real users in Ethiopia, and ships with Amharic and English in mind.",
  ],
};

export const ABOUT = {
  story: [
    "I'm a full-stack developer in Addis Ababa. I build mobile apps and the web platforms and backends behind them, and I like taking a product from the first screen all the way to deployment.",
    "Most of my work is made for Ethiopia: payments through Telebirr, CBE and Bank of Abyssinia, interfaces in Amharic and English, and services people use every day. I built Pedal Delivery solo in six months for a client, from design to the Google Play Store.",
    "Alongside my work I'm studying at Microlinc College.",
  ],
  does: [
    { title: "Mobile apps", text: "Customer and driver apps in React Native with Expo." },
    { title: "Web platforms", text: "Marketplaces and ticketing sites, with 3D where it helps." },
    { title: "Backends", text: "Go and MongoDB APIs, admin sites, Google Maps and local payments." },
  ],
  facts: [
    ["Based in", "Addis Ababa, Ethiopia"],
    ["Studying", "Microlinc College, 3rd year"],
    ["Languages", "Amharic and English, both very good"],
    ["Internship", "Kuraz Tech, 2024"],
    ["Training", "Claude and Anthropic skills, 2026"],
  ] as [string, string][],
};

export type ProjectCategory = "app" | "website";
export type ProjectStatus = "Live" | "In progress" | "Coming soon";
export interface ProjectLink {
  label: string; // button text, e.g. "Visit site", "GitHub", "Download APK"
  href: string;
}
export interface Project {
  id: string; // unique, lowercase, no spaces
  category: ProjectCategory; // "app" shows under Applications, "website" under Websites
  name: string;
  kind: string; // one line: what it is
  desc: string; // two sentences max
  tags: string[];
  status: ProjectStatus;
  year?: string;
  img?: string; // poster in /public/images. Leave out to show an auto-made placeholder
  hero?: string; // small WebP (about 800px wide) for the 3D hero. Leave out to keep the project out of the hero
  heroRatio?: number; // hero width / height, e.g. 800 / 451
  links: ProjectLink[]; // first link is the main button. Leave empty for none
}

/*
  ADD A NEW APP: copy one block below, paste it where you want it in the list, edit it.
  1. Put the poster in public/images/ (optional, a placeholder shows without it).
  2. Fill in the fields. Links are optional, add as many as you like.
     Set category to "app" or "website". Within each section the project nearest the top shows first, so keep Pedal Delivery first for apps and Tikit then Gebeya Store for websites.
  3. Run npm run build and deploy. The grid, the 3D hero and the chat
     assistant all update from this list. No other file needs changes.

  {
    id: "my-app",
    category: "app",
    name: "My App",
    kind: "What it is in a few words",
    desc: "What it does for people, in one or two sentences.",
    tags: ["React Native", "Go"],
    status: "In progress",
    year: "2026",
    img: "/images/my-app.jpg",
    hero: "/images/hero-my-app.webp", // optional
    heroRatio: 800 / 451, // optional
    links: [
      { label: "Visit site", href: "https://..." },
      { label: "GitHub", href: "https://github.com/..." },
    ],
  },
*/
export const PROJECTS: Project[] = [
  {
    id: "pedal",
    category: "app",
    name: "Pedal Delivery",
    kind: "Food delivery for Bahir Dar",
    desc: "Browse local restaurants, order, and pay with TeleBirr, CBE bank transfer or cash on delivery.",
    tags: ["Mobile app", "Delivery", "Payments"],
    status: "Live",
    img: "/images/pedal.jpg",
    hero: "/images/hero-pedal.webp",
    heroRatio: 800 / 451,
    links: [{ label: "Visit site", href: "https://pedal-delivery.vercel.app" }],
  },
  {
    id: "tikit",
    category: "website",
    name: "Tikit.",
    kind: "Event tickets for Addis Ababa",
    desc: "Pick your ticket, pay with Telebirr, CBE or Bank of Abyssinia, and carry your QR on your phone. No sign-up.",
    tags: ["Web app", "Ticketing", "Payments"],
    status: "Live",
    year: "2026",
    img: "/images/tikit.jpg",
    hero: "/images/hero-tikit.webp",
    heroRatio: 800 / 450,
    links: [{ label: "Visit site", href: "https://tikit-blog.vercel.app/" }],
  },
  {
    id: "gebeya",
    category: "website",
    name: "Gebeya Store",
    kind: "3D marketplace with a shop for every seller",
    desc: "Walk into a 3D store, tap an item to see the shops that sell it, and pay with Telebirr or CBE.",
    tags: ["Web app", "3D marketplace", "Payments"],
    status: "Live",
    year: "2026",
    img: "/images/gebeya.jpg",
    links: [{ label: "Visit site", href: "https://gebeya-store.vercel.app/" }],
  },
  {
    id: "birrpulse",
    category: "app",
    name: "Birr Pulse",
    kind: "Money tracker from your bank SMS",
    desc: "Turns bank messages into income, expenses, budgets and debts. Made for Ethiopia, in Amharic and English.",
    tags: ["Mobile app", "Finance", "Amharic and English"],
    status: "Live",
    year: "2026",
    img: "/images/birrpulse.jpg",
    links: [{ label: "Visit site", href: "https://birr-pulse.vercel.app" }],
  },
  {
    id: "hulu",
    category: "app",
    name: "Hulu Service",
    kind: "Local service marketplace",
    desc: "Find electricians, plumbers, cleaners and tutors and book them in Amharic or English, with a direct APK download.",
    tags: ["Mobile app", "Marketplace", "Amharic and English"],
    status: "Live",
    img: "/images/hulu.jpg",
    hero: "/images/hero-hulu.webp",
    heroRatio: 800 / 385,
    links: [{ label: "Visit site", href: "https://hulu-service.vercel.app" }],
  },
  {
    id: "yova",
    category: "app",
    name: "YOVA",
    kind: "Virtual assistant app",
    desc: "Your schedule, notes, tasks and an AI assistant on one calm dashboard. The blog documents how it was built.",
    tags: ["Mobile app", "AI assistant", "Dashboard"],
    status: "Live",
    img: "/images/yova.jpg",
    hero: "/images/hero-yova.webp",
    heroRatio: 800 / 409,
    links: [{ label: "Visit site", href: "https://yova-virtual-assistant.vercel.app" }],
  },
];

export interface Tech {
  name: string;
  Icon: IconType;
  color?: string;
}
export const STACK: { group: string; items: Tech[] }[] = [
  {
    group: "Mobile",
    items: [
      { name: "React Native", Icon: SiReact, color: "#61DAFB" },
      { name: "Expo Go", Icon: SiExpo },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
    ],
  },
  {
    group: "Web",
    items: [
      { name: "React JS", Icon: SiReact, color: "#61DAFB" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Three.js", Icon: SiThreedotjs },
    ],
  },
  {
    group: "Backend and data",
    items: [
      { name: "Golang", Icon: SiGo, color: "#00ADD8" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
    ],
  },
  {
    group: "Tools",
    items: [
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub },
      { name: "Google Maps", Icon: SiGooglemaps, color: "#4285F4" },
    ],
  },
];

export interface Milestone {
  title: string;
  org: string;
  when: string;
  kind: "work" | "study" | "training";
  note?: string;
}
// Career journey, newest first. Edit freely.
export const JOURNEY: Milestone[] = [
  {
    title: "Undergraduate studies, 3rd year",
    org: "Microlinc College, Addis Ababa",
    when: "Present",
    kind: "study",
  },
  {
    title: "Full-stack developer, Pedal Delivery App",
    org: "Wubshet (client), Addis Ababa",
    when: "Mar 2026 - Sep 2026",
    kind: "work",
    note: "6 mos",
  },
  {
    title: "Claude and Anthropic skills training",
    org: "Training",
    when: "2026",
    kind: "training",
  },
  {
    title: "Undergraduate studies, freshman year",
    org: "Adama Science and Technology University (ASTU)",
    when: "Earlier",
    kind: "study",
  },
  {
    title: "Internship",
    org: "Kuraz Tech",
    when: "2024",
    kind: "training",
  },
];

// Resume opened by the hero "View Resume" button (regenerate with scripts/make_resume.py)
export const RESUME = "/resume.pdf";
