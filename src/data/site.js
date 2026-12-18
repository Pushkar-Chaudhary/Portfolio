import { SiDailydotdev, SiGithub, SiInstagram, SiX } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";

export const SITE_URL = "https://pushkarchaudhary.com.np";

export const identity = {
  name: "Pushkar Chaudhary",
  handle: "@chaucodes",
  email: "pushkarchaudhary256@gmail.com",
  location: "Itahari, Nepal",
  region: "Itahari, Sunsari",
  role: "Frontend developer, aspiring software engineer, and BCA student",
  positioning: "Frontend developer & aspiring software engineer",
  summary:
    "I build web applications with React, Node.js, and MongoDB, focusing on clean interfaces, readable code, and details that make everyday software feel calm and reliable.",
  homeIntro:
    "I'm from Itahari, Nepal. I build web applications with React, Node.js, and MongoDB, caring about clear interfaces, readable code, and the details that make everyday software pleasant to use.",
  learning:
    "Right now I'm deepening my fundamentals across TypeScript, Python, and AI application development with the Gemini API.",
  openTo: "Collaborations and thoughtful work",
};

export const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Experiments", path: "/experiments" },
  { name: "Stack", path: "/stack" },
  { name: "Contact", path: "/contact" },
];

export const socialChannels = [
  { name: "GitHub", handle: "@Pushkar-Chaudhary", url: "https://github.com/Pushkar-Chaudhary", icon: SiGithub },
  { name: "LinkedIn", handle: "@pushkar-chy", url: "https://www.linkedin.com/in/pushkar-chy/", icon: FaLinkedinIn },
  { name: "X", handle: "@pushkar_chau07", url: "https://x.com/pushkar_chau07", icon: SiX },
  { name: "Instagram", handle: "@pushkar.chau", url: "https://www.instagram.com/pushkar.chau/", icon: SiInstagram },
  { name: "daily.dev", handle: "Daily.dev profile", url: "https://dly.to/OBuZ1OoFnvu", icon: SiDailydotdev },
];

export const sameAs = socialChannels.map((channel) => channel.url);

export const interests = [
  {
    label: "Python",
    text: "Building comfort with Python fundamentals, scripting, and backend workflows.",
  },
  {
    label: "AI & LLM development",
    text: "Integrating structured Gemini API capabilities into web apps like Career Sathi.",
  },
  {
    label: "TypeScript",
    text: "Adopting stronger static typing to make growing codebases safer to maintain.",
  },
];

export const timeline = [
  {
    year: "2026",
    title: "Full-stack depth & visual craft",
    text: "Refining UI precision alongside React, Express, and MongoDB, while expanding AI features in Career Sathi.",
  },
  {
    year: "2025",
    title: "Building with React & the MERN stack",
    text: "Shipped multi-page web apps, responsive layouts, REST APIs, and interactive user flows from concept to deployment.",
  },
  {
    year: "2024",
    title: "Foundations in web engineering",
    text: "Started with semantic HTML, modern CSS, and core JavaScript, building small utilities and web experiments.",
  },
];

export const stackGroups = [
  {
    id: "languages",
    title: "Languages",
    note: "Used in projects, with TypeScript and Python still being deepened.",
    items: [
      { name: "JavaScript", detail: "ES6+ across the web apps" },
      { name: "TypeScript", detail: "In active use, and still being studied more deeply" },
      { name: "HTML5", detail: "Semantic structure" },
      { name: "CSS3", detail: "Layout, responsive design, and motion" },
      { name: "Python", detail: "Currently learning fundamentals and scripting" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    note: "The interface layer of the portfolio and the shipped apps.",
    items: [
      { name: "React 19", detail: "Primary interface library" },
      { name: "Vite", detail: "Dev server and production builds" },
      { name: "Tailwind CSS 4", detail: "Utility styling" },
      { name: "Astro", detail: "Listed among the frontend tools in use" },
      { name: "Framer Motion", detail: "Restrained interface motion" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    note: "Server routes behind the full-stack projects.",
    items: [
      { name: "Node.js", detail: "Runtime for APIs and apps" },
      { name: "Express.js", detail: "HTTP routes and server logic" },
      { name: "REST", detail: "Used for app data in Aafno Kura and related projects" },
      { name: "EJS", detail: "Server-rendered views in Aafno Kura" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    note: "Persistence already present in the work.",
    items: [
      { name: "MongoDB", detail: "Posts, profiles, articles, and career data" },
      { name: "Supabase", detail: "Guestbook authentication and messages" },
      { name: "LocalStorage", detail: "Notes stay in the browser" },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks & APIs",
    note: "Application frameworks and the AI API already integrated.",
    items: [
      { name: "React", detail: "Component-based interfaces" },
      { name: "Express", detail: "API layer" },
      { name: "Gemini API", detail: "Server-side requests in Career Sathi" },
    ],
  },
  {
    id: "tools",
    title: "Development tools",
    note: "The working set around the code.",
    items: [
      { name: "VS Code", detail: "Editor" },
      { name: "Cursor", detail: "Editor" },
      { name: "Git", detail: "Version control" },
      { name: "GitHub", detail: "Source hosting" },
      { name: "Vercel", detail: "Deployments" },
      { name: "Figma", detail: "UI/UX design basics" },
    ],
  },
];

export const references = [
  ["Brittany Chiang", "https://brittanychiang.com"],
  ["Bruno Simon", "https://bruno-simon.com"],
  ["Josh W. Comeau", "https://www.joshwcomeau.com"],
  ["Rauno Freiberg", "https://rauno.me"],
  ["Lee Robinson", "https://leerob.com"],
  ["Emil Kowalski", "https://emilkowal.ski"],
  ["Manish Tamang", "https://manishtamang.com"],
];
