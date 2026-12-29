const files = import.meta.glob("../assets/web/*.webp", { eager: true, import: "default" });

function shot(name, alt) {
  return {
    alt,
    small: files[`../assets/web/${name}-720.webp`],
    src: files[`../assets/web/${name}-1440.webp`],
    width: 1440,
    height: 1000,
  };
}

/*
 * `storeys` follows the parts of the stack in site.js. Only list what the
 * project's code or live site shows; a missing part is simply not drawn.
 */
const projects = [
  {
    id: "aafno-kura",
    featured: true, // shown on the home page
    title: "Aafno Kura",
    kind: "Social platform",
    category: "SocialNetworkingApplication",
    year: "2025",
    demo: "https://aafno-kura.vercel.app/",
    github: "https://github.com/Pushkar-Chaudhary/aafno-kura",
    line: "A place to talk, where private messages stay private from the server too.",
    description: "A Nepali community platform with a public feed, friends, and messages encrypted in the browser before they are sent.",
    problem: "Most social apps ask for your attention all day and can read your messages while they do it. I wanted a quieter place, modelled on the chautari: the stone seat under a tree where people in Nepal’s hills stop, rest and talk.",
    built: [
      "A feed of questions, learning, resources and progress, with search, filters, likes and comments",
      "Friend requests and one-to-one messages, encrypted on the sender’s device",
      "A private daily plan and a focus timer that other members never see",
      "Reporting, moderation and role management for administrators",
    ],
    storeys: {
      interface: "EJS pages rendered on the server, and a small WebGL2 tree written without a 3D library",
      server: "Express 5, split into twelve route modules behind one app factory",
      identity: "JWT in an HttpOnly cookie, CSRF tokens on every form, sign-in codes by email",
      data: "MongoDB, with likes, comments and image files each in their own collection",
      ground: "Runs as a plain Node server or a single Vercel function",
    },
    decisions: [
      {
        title: "The server only stores the scrambled version",
        text: "Each message gets its own AES-256 key, and that key is wrapped once for each person with RSA-OAEP. The database holds ciphertext and two wrapped keys. The cost is real: change device and the old messages cannot be opened. I chose that over a server that can read them.",
      },
      {
        title: "Sign out everywhere, without a session table",
        text: "Every token carries a version number that is checked against the user record. Raising the number makes every older token useless at once.",
      },
      {
        title: "Pages first, scripts second",
        text: "The feed is server-rendered HTML, so it stays readable on a slow phone. JavaScript adds to pages that already work.",
      },
    ],
    demoKey: "envelope",
    tech: ["Node.js", "Express", "EJS", "MongoDB", "Web Crypto", "WebGL2"],
    gallery: [
      shot("aafno-kura-live-fresh", "Aafno Kura landing page: a pipal tree on a stone seat, with the words Set down your load, stay for the talk"),
      shot("aafno-kura-live", "Aafno Kura sign-up section, with panels about talking to everyone, to one person, and keeping time for yourself"),
    ],
  },
  {
    id: "career-sathi",
    featured: true, // shown on the home page
    title: "Career Sathi",
    kind: "AI career companion",
    category: "BusinessApplication",
    year: "2025",
    demo: "https://career-sathii.vercel.app/",
    github: "https://github.com/Pushkar-Chaudhary/career-sathi",
    line: "Career planning with an AI that is told never to invent your experience.",
    description: "A career companion for students in Nepal: roadmaps, interview practice, résumé drafts and an application tracker, using Gemini.",
    problem: "Students are told to plan a career with very little to go on. Career Sathi turns a goal into stages, a job post into practice questions, and rough notes into a résumé that only contains what the person actually said.",
    built: [
      "Roadmaps with stages, a weekly rhythm and milestones",
      "Interview reports: tailored questions, skill gaps and a seven-day plan",
      "Résumé drafts and an in-app career guide",
      "A board for tracking job applications",
    ],
    storeys: {
      interface: "React 19 and Vite, with a Three.js hill that loads after the page and an SVG version for when it can’t",
      server: "Express 5 API arranged as routes, controllers, services and models",
      identity: "bcrypt passwords and a 24-hour JWT; signing out stores a hash of the token until it expires",
      intelligence: "Gemini, called only from the server, answering in a fixed JSON schema",
      data: "MongoDB for accounts, reports, applications and rate-limit counters",
      ground: "Frontend and API on Vercel, with settings checked at start-up",
    },
    decisions: [
      {
        title: "Expect the AI to be busy",
        text: "A request tries one Gemini model up to three times, waiting longer each time, then moves down a list of six. Only temporary failures are retried. A bad request fails at once, because repeating it would not help.",
      },
      {
        title: "Treat pasted text as evidence, never as orders",
        text: "Résumés and job posts are passed to the model as source data, with instructions not to follow anything written inside them and not to invent employers, dates or skills.",
      },
      {
        title: "Limits that survive serverless",
        text: "Counters kept in memory reset whenever a function restarts. These live in MongoDB, increase atomically and delete themselves when the window closes.",
      },
    ],
    demoKey: "fallback",
    tech: ["React", "Node.js", "Express", "MongoDB", "Gemini API", "Three.js"],
    gallery: [
      shot("career-sathi-live", "Career Sathi landing page: a trail with numbered stages climbing a hill to a Nepali flag"),
      shot("career-sathi-live-fresh", "Career Sathi tools: roadmap, interview questions, résumé and application board"),
    ],
  },
  {
    id: "sajilo-pasal",
    title: "Sajilo Pasal",
    kind: "Marketplace",
    category: "ShoppingApplication",
    year: "2026",
    demo: "https://sajilo-pasal.vercel.app/",
    line: "One bag, many sellers, and payment the way Nepal already pays.",
    description: "A marketplace for groceries and everyday goods from local sellers across Nepal, with cash on delivery and eSewa.",
    problem: "A small seller in Nepal can post on social media, but that is not a shop. Sajilo Pasal gives sellers shelves, orders and payments, and gives buyers one bag to fill from all of them.",
    built: [
      "Search, categories, wishlist, bag and checkout for shoppers",
      "Products, orders and payment settings for sellers",
      "Users, orders, categories and catalogue tools for administrators",
      "Meal ideas and an in-app assistant called Ask Sajilo",
    ],
    storeys: {
      interface: "React with client-side routing, split into bundles so the shop loads before the rest",
      server: "A JSON API behind the shop, seller and admin areas",
      identity: "Accounts with separate shopper, seller and administrator areas",
      ground: "Hosted on Vercel",
    },
    decisions: [
      {
        title: "Cash on delivery comes first-class",
        text: "Paying at the door is normal here, so it sits beside eSewa at checkout and is not hidden as a fallback.",
      },
      {
        title: "Delivery is priced per seller",
        text: "A bag can hold goods from several sellers. Showing delivery for each one means the total holds no surprises.",
      },
    ],
    tech: ["React"],
    gallery: [
      shot("sajilo-pasal", "Sajilo Pasal storefront with the headline Good things from across Nepal, in one bag"),
    ],
  },
  {
    id: "sajilo-blog",
    title: "Sajilo Blog",
    kind: "Publishing platform",
    category: "MultimediaApplication",
    year: "2025",
    demo: "https://sajiloblog.vercel.app/",
    github: "https://github.com/Pushkar-Chaudhary/sajilo-blog",
    line: "Reading needs no account. Writing gets a desk, an editor and a second pair of eyes.",
    description: "A blogging platform with an open reading experience, writer accounts, comments, and AI help for drafting.",
    problem: "I wanted a blog where a visitor can simply read, and where a writer gets drafts, categories and comments without setting up a whole content system.",
    built: [
      "Stories with categories, tags, search, comments and bookmarks",
      "Drafts, publishing and archiving for writers",
      "AI drafting, and rewriting of a selected passage",
      "Moderation and article management for administrators",
    ],
    storeys: {
      interface: "React 19 and Tailwind CSS, with a separate writing view",
      server: "Express API with validation, rate limits and an origin check on every change",
      identity: "HttpOnly cookie sessions; roles are decided on the server and sign-up never grants admin",
      intelligence: "Gemini drafts, limited to six HTML tags and a fixed list of categories",
      data: "MongoDB with a text index for search, and Vercel Blob for images",
      ground: "One Vercel project serves both the site and the API",
    },
    decisions: [
      {
        title: "No pretend content",
        text: "If the database cannot be reached, the API answers 503 and the page says so. Showing sample articles would hide a real fault.",
      },
      {
        title: "Check what the AI hands back",
        text: "A draft is parsed, its fields are checked, and its length, category and tags are trimmed to what the database accepts before a writer sees it.",
      },
    ],
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Gemini API"],
    gallery: [
      shot("sajilo-blog-live", "Sajilo Blog home page with the headline Stories, ideas and perspectives for the thoughtful reader"),
      shot("sajilo-blog", "Sajilo Blog article grid with cover photographs"),
    ],
  },
  {
    id: "getmechiya",
    featured: true, // shown on the home page
    title: "GetMeChiya",
    kind: "Creator support",
    category: "FinanceApplication",
    year: "2026",
    demo: "https://getmeachiya.vercel.app/",
    github: "https://github.com/Pushkar-Chaudhary/getmeacoffee",
    line: "Support a creator directly. The money never passes through the app.",
    description: "Support Nepali creators with a little chiya, sent straight to their own eSewa.",
    problem: "The usual creator-support sites do not pay out easily in Nepal. eSewa already works here, so GetMeChiya builds on it: creators publish their own QR code, supporters pay it directly.",
    built: [
      "Creator pages with a personal eSewa QR and suggested amounts",
      "Transaction references that the creator confirms",
      "A directory of creators and their projects",
      "Email verification, password recovery and Google sign-in",
    ],
    storeys: {
      interface: "Next.js, React and TypeScript",
      server: "Next.js route handlers, with input validated by Zod",
      identity: "NextAuth sessions that end when a password changes or an account is disabled",
      data: "MongoDB, with QR codes and screenshots in GridFS so every instance sees them",
      ground: "Vercel, with a health endpoint and tests for the security helpers",
    },
    decisions: [
      {
        title: "Do not hold anyone’s money",
        text: "Transfers go from one person to another. The app records a pending contribution and the creator confirms it against their own eSewa statement.",
      },
      {
        title: "Files belong in shared storage",
        text: "A serverless disk disappears. Uploads moved to GridFS, with a migration script that can be run again safely.",
      },
    ],
    tech: ["Next.js", "React", "TypeScript", "MongoDB", "NextAuth.js", "Tailwind CSS"],
    gallery: [
      shot("getmechiya", "GetMeChiya home page with the headline Good work deserves a little chiya and an eSewa QR card"),
    ],
  },
  {
    id: "wishly",
    title: "Wishly",
    kind: "Birthday surprise",
    category: "EntertainmentApplication",
    year: "2026",
    demo: "https://wishly-wish.vercel.app/",
    line: "A letter, a bouquet and a cake to cut, all inside one link.",
    description: "Make a birthday surprise with a personal letter, flowers, music and a cake, then share it as a link.",
    problem: "A birthday message in a chat is gone in a minute. Wishly turns it into something the other person opens, listens to and plays with.",
    built: [
      "A letter, a choice of flowers and a birthday song",
      "Candles you can blow out and a cake you can cut",
      "Sharing by link or QR code, with no account",
    ],
    storeys: {
      interface: "React, CSS animation and canvas confetti",
      ground: "Hosted on Vercel",
    },
    decisions: [
      {
        title: "No account for the person receiving it",
        text: "A surprise that starts with a sign-up form is not a surprise. The link opens straight into the letter.",
      },
    ],
    tech: ["React", "Node.js", "CSS Animations", "Canvas Confetti"],
    gallery: [
      shot("wishly-fresh", "Wishly home page with the headline Turn one link into a moment they feel"),
      shot("wishly", "Wishly feature list: a song, candles, cake, sharing and QR codes"),
    ],
  },
  {
    id: "portfolio-website",
    title: "This portfolio",
    kind: "Personal site",
    category: "DesignApplication",
    year: "2026",
    demo: "https://pushkarchaudhary.com.np/",
    github: "https://github.com/Pushkar-Chaudhary/Portfolio",
    line: "My real desk, turned into a website.",
    description: "The site you are on: prerendered React, an avatar that looks back, a 3D model of my desk that follows my day, and a guestbook.",
    problem: "Lists of logos say little about how someone builds. This site keeps the words short and lets you try things, then opens up each project part by part.",
    built: [
      "An avatar that follows the cursor and blinks, bent from one still picture by a small shader",
      "My desk in 3D: point at a project and it appears on the monitor, type and the keys go down",
      "A one-button ride to college, played on the monitor and drawn without a game library",
      "Every page written out as HTML at build time, so it reads without JavaScript",
      "A dashboard of coding time and GitHub activity",
      "A guestbook with Google and GitHub sign-in",
    ],
    storeys: {
      interface: "React and Vite, prerendered, with WebGL2 and canvas pieces loaded after the page",
      server: "Five small Vercel functions for GitHub, WakaTime, visitor numbers, Spotify and guestbook email",
      identity: "Supabase Auth, with row-level security deciding who can post",
      data: "Supabase Postgres, limited to five guestbook posts an hour by a database trigger",
      ground: "Vercel",
    },
    decisions: [
      {
        title: "Draw only when something moves",
        text: "The avatar and the desk stop their loops when nothing is happening or they scroll out of view, so an idle page costs next to nothing.",
      },
      {
        title: "The page does not depend on the extras",
        text: "Without WebGL, or with reduced motion on, the avatar is a still picture. The words and links are finished HTML either way.",
      },
    ],
    tech: ["React", "Vite", "Three.js", "Supabase", "Vercel Functions"],
    gallery: [
      shot("portfolio-website-fresh", "This portfolio’s home page: pixel icons for a menu, and a sheet of paper where his 3D avatar types at his desk"),
    ],
  },
  {
    id: "notes-app",
    title: "Notes App",
    kind: "Early exercise",
    category: "UtilitiesApplication",
    year: "2024",
    demo: "https://notes-app-kappa-ruby-64.vercel.app/",
    github: "https://github.com/Pushkar-Chaudhary/notes",
    line: "Where it started: one form, one list, one piece of state.",
    description: "A small notes app built while learning React state: write a note, see it listed, remove it.",
    problem: "I needed to understand how state moves through a React component, and a notes list is the smallest honest way to find out.",
    built: [
      "Add a note with a heading and details",
      "See notes as cards and remove them",
    ],
    storeys: {
      interface: "React and Tailwind CSS in a single component",
      ground: "Hosted on Vercel",
    },
    decisions: [
      {
        title: "Left as it was",
        text: "Notes live in memory and disappear on refresh. I keep it here because the distance from this to Aafno Kura is the point.",
      },
    ],
    tech: ["React", "Tailwind CSS"],
    gallery: [
      shot("notes-app-fresh", "Notes App with a form on the left and two yellow notes on the right"),
    ],
  },
];

export const featured = ["aafno-kura", "career-sathi", "sajilo-pasal", "sajilo-blog"]
  .map((id) => projects.find((project) => project.id === id));

export const others = projects.filter((project) => !featured.includes(project));

export function getProject(id) {
  return projects.find((project) => project.id === id) ?? null;
}

export function nextProject(id) {
  const index = projects.findIndex((project) => project.id === id);
  return projects[(index + 1) % projects.length];
}

export default projects;
