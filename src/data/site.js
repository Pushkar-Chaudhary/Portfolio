export const SITE_URL = "https://pushkarchaudhary.com.np";

export const identity = {
  name: "Pushkar Chaudhary",
  handle: "@chaucodes",
  email: "pushkarchaudhary256@gmail.com",
  role: "Full-Stack Developer",
  location: "Itahari, Sunsari, Nepal",
};

export const navItems = [
  { name: "Home", path: "/", icon: "home" },
  { name: "Projects", path: "/projects", icon: "folder" },
  { name: "About", path: "/about", icon: "badge" },
  { name: "Activity", path: "/dashboard", icon: "monitor" },
  { name: "Guestbook", path: "/guestbook", icon: "notepad" },
  { name: "Contact", path: "/contact", icon: "mail" },
];

export const footerItems = [
  { name: "Services", path: "/services", icon: "toolbox" },
  { name: "Stack", path: "/stack", icon: "floppy" },
  { name: "Experiments", path: "/experiments", icon: "flask" },
];

export const socialChannels = [
  { name: "GitHub", handle: "@Pushkar-Chaudhary", url: "https://github.com/Pushkar-Chaudhary" },
  { name: "LinkedIn", handle: "@pushkarchau", url: "https://www.linkedin.com/in/pushkarchau/" },
  { name: "X", handle: "@pushkar_chau07", url: "https://x.com/pushkar_chau07" },
  { name: "Instagram", handle: "@pushkar.chau", url: "https://www.instagram.com/pushkar.chau/" },
  { name: "daily.dev", handle: "Daily.dev profile", url: "https://dly.to/OBuZ1OoFnvu" },
];

/** The parts of a finished product, from the screen down. */
export const storeys = [
  {
    id: "interface",
    name: "Interface",
    practice: "Frontend engineering",
    text: "The part people touch. Pages that load quickly, read well on a cheap phone and keep working when the connection does not.",
    tools: [
      { name: "React", detail: "Career Sathi, Sajilo Blog, Sajilo Pasal and this site" },
      { name: "Next.js", detail: "GetMeChiya" },
      { name: "EJS", detail: "Server-rendered pages in Aafno Kura" },
      { name: "Tailwind CSS", detail: "Sajilo Blog, GetMeChiya and Aafno Kura" },
      { name: "Three.js and WebGL2", detail: "The avatar and desk here, and scenes in Career Sathi and Aafno Kura" },
    ],
  },
  {
    id: "server",
    name: "Server",
    practice: "Backend and API development",
    text: "Routes, rules and the connections between things. Inputs are checked at the door and errors say what went wrong.",
    tools: [
      { name: "Node.js", detail: "The runtime under every project with a server" },
      { name: "Express", detail: "APIs for Career Sathi, Sajilo Blog and Aafno Kura" },
      { name: "Next.js route handlers", detail: "GetMeChiya’s API" },
      { name: "REST", detail: "JSON endpoints with validation and rate limits" },
      { name: "Nodemailer", detail: "Verification codes and thank-you notes" },
    ],
  },
  {
    id: "identity",
    name: "Identity",
    practice: "Authentication and security",
    text: "Who are you, and what may you do here? Decided on the server, every time, with sessions that can be taken back.",
    tools: [
      { name: "JWT in HttpOnly cookies", detail: "Sessions that page scripts cannot read" },
      { name: "NextAuth.js", detail: "Email and Google sign-in for GetMeChiya" },
      { name: "Supabase Auth", detail: "Guestbook sign-in with Google and GitHub" },
      { name: "Web Crypto", detail: "Encrypted messages in Aafno Kura" },
      { name: "Helmet, CSRF tokens, rate limits", detail: "Everyday protection for forms and APIs" },
    ],
  },
  {
    id: "intelligence",
    name: "AI",
    practice: "AI-powered applications",
    text: "Language models behind a server, given a schema to fill and limits to respect, with a plan for when they fail.",
    tools: [
      { name: "Gemini API", detail: "Career Sathi and Sajilo Blog" },
      { name: "Structured output", detail: "JSON schemas in place of free text" },
      { name: "Retries and fallbacks", detail: "Six models tried in order in Career Sathi" },
    ],
  },
  {
    id: "data",
    name: "Data",
    practice: "Database architecture",
    text: "What the product remembers. Shaped around the questions the screens will ask, and indexed for them.",
    tools: [
      { name: "MongoDB and Mongoose", detail: "Aafno Kura, Career Sathi, Sajilo Blog and GetMeChiya" },
      { name: "Supabase Postgres", detail: "The guestbook, with row-level security" },
      { name: "GridFS and Vercel Blob", detail: "Uploaded images" },
    ],
  },
  {
    id: "ground",
    name: "Hosting",
    practice: "Deployment and infrastructure",
    text: "Where it all stands. Repeatable builds, settings checked at start-up and a real address people can open.",
    tools: [
      { name: "Vercel", detail: "Hosting and serverless functions for every live project" },
      { name: "Vite", detail: "Builds" },
      { name: "Git and GitHub", detail: "Version control and source hosting" },
      { name: "Node’s test runner", detail: "Tests in Aafno Kura and Career Sathi" },
    ],
  },
];

export const languages = [
  { name: "JavaScript", detail: "The language of most of my projects" },
  { name: "TypeScript", detail: "Used in GetMeChiya, and still being studied" },
  { name: "HTML and CSS", detail: "Written by hand for this site" },
  { name: "Python", detail: "Learning the fundamentals" },
];

export const workbench = [
  { name: "VS Code and Cursor", detail: "Editors" },
  { name: "Figma", detail: "Sketching interfaces" },
  { name: "Postman", detail: "Trying APIs" },
];

export const timeline = [
  {
    year: "2024",
    title: "Learning the ground rules",
    text: "Semantic HTML, CSS and JavaScript, then React. The Notes App dates from here.",
  },
  {
    year: "2025",
    title: "Building whole products",
    text: "Aafno Kura, Career Sathi and Sajilo Blog: accounts, databases, APIs and an AI model behind real interfaces.",
  },
  {
    year: "2026",
    title: "Products for how Nepal works",
    text: "Sajilo Pasal and GetMeChiya, built around eSewa and cash on delivery. TypeScript and Next.js joined the stack.",
  },
];

export const learning = [
  { name: "TypeScript", detail: "Stronger types, so larger codebases are safer to change." },
  { name: "Python", detail: "Fundamentals, scripting and backend work." },
  { name: "AI applications", detail: "Reliable, structured use of language models inside ordinary software." },
];

export const services = [
  {
    title: "A website for your business",
    text: "A fast site that explains what you do, works on phones and can be found on Google. Useful for shops, schools, clinics, hotels and anyone whose customers search before they visit.",
  },
  {
    title: "An online shop",
    text: "Products, a bag, orders and payment by eSewa or cash on delivery. I have built these flows in Sajilo Pasal and GetMeChiya.",
    link: { label: "See Sajilo Pasal", path: "/projects/sajilo-pasal" },
  },
  {
    title: "Software for how you work",
    text: "When a register or a spreadsheet stops being enough: bookings, records, staff accounts, reports. Built as a web app, so there is nothing to install.",
  },
  {
    title: "AI inside a product",
    text: "Drafting, summarising or guiding, with limits and checks around the model so the result can be trusted.",
    link: { label: "See Career Sathi", path: "/projects/career-sathi" },
  },
  {
    title: "An API or a database",
    text: "The part behind an app you already have: accounts, permissions, data models and connections to other services.",
    link: { label: "See Aafno Kura", path: "/projects/aafno-kura" },
  },
];

export const process = [
  {
    title: "Talk",
    text: "We start with the problem, not the technology. In Itahari we can meet; anywhere else, a call or email works.",
  },
  {
    title: "Plan",
    text: "You get a short written plan: what will be built first, what can wait, and what it needs to run.",
  },
  {
    title: "Build in the open",
    text: "You get a private link early and can try each part as it is finished.",
  },
  {
    title: "Hand over",
    text: "The site goes live on your own domain and accounts, with notes on how to look after it.",
  },
];

export const questions = [
  {
    q: "Do you only work with people in Itahari?",
    a: "No. I am based in Itahari, in Sunsari district, and happy to meet people nearby. I also work online with anyone in Nepal or abroad.",
  },
  {
    q: "Can my website take eSewa payments?",
    a: "Yes. GetMeChiya uses personal eSewa QR codes and Sajilo Pasal offers eSewa beside cash on delivery. Which approach suits you depends on whether you have a merchant account.",
  },
  {
    q: "What will I need to provide?",
    a: "Your text, photos and logo if you have them, and one person who can answer questions. If the text is not ready, we can write it together.",
  },
  {
    q: "Can you take over something that already exists?",
    a: "Often, yes. Send me the link and tell me what is wrong with it. I will say honestly whether repairing or rebuilding makes more sense.",
  },
];
