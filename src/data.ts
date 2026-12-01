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
  title: "Full-stack developer",
  about: [
    "I design and build mobile apps and the web platforms behind them: React Native on the phone, Go and MongoDB on the server, and a site that explains each product.",
    "Every app here is live, made for real users in Ethiopia, and ships with Amharic and English in mind.",
  ],
};

export type ProjectStatus = "Live" | "In progress" | "Coming soon";
export interface ProjectLink {
  label: string; // button text, e.g. "Visit site", "GitHub", "Download APK"
  href: string;
}
export interface Project {
  id: string; // unique, lowercase, no spaces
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
  ADD A NEW APP: copy one block below, paste it BELOW Tikit, edit it.
  1. Put the poster in public/images/ (optional, a placeholder shows without it).
  2. Fill in the fields. Links are optional, add as many as you like.
     Keep Pedal Delivery first and Tikit second: paste new projects below Tikit.
  3. Run npm run build and deploy. The grid, the 3D hero and the chat
     assistant all update from this list. No other file needs changes.

  {
    id: "my-app",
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
    id: "birrpulse",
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

// Resume opened by the hero "View Resume" button (regenerate with scripts/make_resume.py)
export const RESUME = "/resume.pdf";