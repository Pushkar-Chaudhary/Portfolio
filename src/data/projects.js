import aafnoKuraPreview from "../assets/projects/aafno-kura-live-fresh.png";
import aafnoKuraAlt from "../assets/projects/aafno-kura-live.png";
import sajiloBlogPreview from "../assets/projects/sajilo-blog-live.png";
import sajiloBlogAlt from "../assets/projects/sajilo-blog.png";
import sajiloPasalPreview from "../assets/projects/sajilo-pasal.png";
import getMeChiyaPreview from "../assets/projects/getmechiya.png";
import wishlyPreview from "../assets/projects/wishly-fresh.png";
import wishlyAlt from "../assets/projects/wishly.png";
import portfolioPreview from "../assets/projects/portfolio-website-fresh.png";
import portfolioAlt from "../assets/projects/portfolio-website.png";
import notesPreview from "../assets/projects/notes-app-fresh.png";
import notesAlt from "../assets/projects/notes-app.png";
import careerFresh from "../assets/projects/career-sathi-live-fresh.png";

const projects = [
  {
    id: "aafno-kura",
    title: "Aafno Kura",
    category: "Full-Stack",
    context: "Social platform",
    demo: "https://aafno-kura.vercel.app/",
    github: "https://github.com/Pushkar-Chaudhary/aafno-kura",
    preview: aafnoKuraPreview,
    description: "A place to share what’s on your mind and catch up with the community.",
    overview: "Share an update, see what others are posting, and join the conversation.",
    hero: true,
    featured: true,
    tech: ["Node.js", "Express", "EJS", "MongoDB", "REST API"],
    highlights: [
      "Share posts and follow what the community is talking about",
      "Posts and profiles stored in MongoDB",
      "Sign in to post, react, and share media",
      "Works on phones and larger screens",
    ],
    status: "Featured",
    year: "2025",
    gallery: [
      { src: aafnoKuraPreview, alt: "Screenshot of the Aafno Kura web app" },
      { src: aafnoKuraAlt, alt: "Another screenshot of the Aafno Kura web app" },
    ],
  },
  {
    id: "career-sathi",
    title: "Career Sathi",
    category: "AI & Gemini",
    context: "Career guidance",
    demo: "https://career-sathii.vercel.app/",
    github: "https://github.com/Pushkar-Chaudhary/career-sathi",
    preview: "/careerisathi.png",
    description: "A career planning app that helps turn your next goal into a practical plan.",
    overview: "Think through your next career move and get ideas for what to learn.",
    hero: false,
    featured: true,
    tech: ["React", "Node.js", "Express", "MongoDB", "Gemini API"],
    highlights: [
      "Get suggestions shaped around your career goals",
      "Break a career path into steps you can work through",
      "See which skills you already have and which to build next",
      "Gemini requests go through a server-side API",
    ],
    status: "AI project",
    year: "2025",
    gallery: [
      { src: "/careerisathi.png", alt: "Screenshot of the Career Sathi web app" },
      { src: careerFresh, alt: "Another screenshot of the Career Sathi web app" },
    ],
  },
  {
    id: "sajilo-blog",
    title: "Sajilo Blog",
    category: "Full-Stack",
    context: "Writing platform",
    demo: "https://sajiloblog.vercel.app/",
    github: "https://github.com/Pushkar-Chaudhary/sajilo-blog",
    preview: sajiloBlogPreview,
    description: "A simple blog for publishing stories and finding something good to read.",
    overview: "A place to share a story or find a new point of view.",
    hero: false,
    featured: true,
    tech: ["React", "Node.js", "Express", "MongoDB"],
    highlights: [
      "A quiet reading layout that keeps the focus on the story",
      "Browse articles by tag or category",
      "Write and publish your own posts",
      "Built with React, Express, and MongoDB",
    ],
    status: "Live App",
    year: "2025",
    gallery: [
      { src: sajiloBlogPreview, alt: "Screenshot of the Sajilo Blog web app" },
      { src: sajiloBlogAlt, alt: "Another screenshot of the Sajilo Blog web app" },
    ],
  },
  {
    id: "sajilo-pasal",
    title: "Sajilo Pasal",
    category: "E-Commerce",
    context: "Local products",
    demo: "https://sajilo-pasal.vercel.app/",
    preview: sajiloPasalPreview,
    description: "Browse products from independent sellers around Nepal.",
    overview: "Find goods from local sellers and explore products made and sold in Nepal.",
    hero: false,
    featured: false,
    tech: ["React"],
    highlights: [
      "Find goods from local sellers",
      "Explore products made and sold in Nepal",
    ],
    status: "Live App",
    year: "2026",
    gallery: [
      { src: sajiloPasalPreview, alt: "Screenshot of the Sajilo Pasal web app" },
    ],
  },
  {
    id: "getmechiya",
    title: "GetMeChiya",
    category: "Full-Stack",
    context: "Creator support",
    demo: "https://getmeachiya.vercel.app/",
    github: "https://github.com/Pushkar-Chaudhary/getmeacoffee",
    preview: getMeChiyaPreview,
    description: "Support Nepali creators with a little chiya, sent straight to their eSewa.",
    overview: "Creators set up a page with their own eSewa QR. Supporters send money directly, then share the transaction ID and leave a kind note.",
    hero: false,
    featured: false,
    tech: ["Next.js", "React", "TypeScript", "MongoDB", "NextAuth.js", "Tailwind CSS"],
    highlights: [
      "Find creators by name or by what they make",
      "Set up a creator page with a personal eSewa QR",
      "Transfers go directly to the creator, who confirms each one",
      "Leave a note along with your support",
    ],
    status: "Live App",
    year: "2026",
    gallery: [
      { src: getMeChiyaPreview, alt: "Screenshot of the GetMeChiya web app" },
    ],
  },
  {
    id: "wishly",
    title: "Wishly",
    category: "Frontend",
    context: "Birthday surprise",
    demo: "https://wishly-wish.vercel.app/",
    preview: wishlyPreview,
    description: "Make a birthday surprise with a personal note, flowers, and a little confetti.",
    overview: "Write a note, choose the flowers, and share the finished surprise with a link.",
    hero: false,
    featured: false,
    tech: ["React", "Node.js", "CSS Animations", "Canvas Confetti"],
    highlights: [
      "Write a note and choose the flowers",
      "Share the finished surprise with a link",
      "Small animations and confetti for the celebration",
    ],
    status: "Personal project",
    year: "2026",
    gallery: [
      { src: wishlyPreview, alt: "Screenshot of the Wishly web app" },
      { src: wishlyAlt, alt: "Another screenshot of the Wishly web app" },
    ],
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    category: "Frontend",
    context: "Personal site",
    demo: "https://pushkar-chaudhary.vercel.app",
    github: "https://github.com/Pushkar-Chaudhary/Portfolio",
    preview: portfolioPreview,
    description: "The site you’re on now. I built it with React, Vite, and Tailwind CSS.",
    overview: "Pages built with React and Vite, including a dashboard for coding time and GitHub activity.",
    contribution: "Built and maintained as this personal site.",
    hero: false,
    featured: false,
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    highlights: [
      "Pages built with React and Vite",
      "A layout that adapts to phones and desktops, with light and dark themes",
      "A dashboard for my coding time and GitHub activity",
    ],
    status: "Active",
    year: "2026",
    gallery: [
      { src: portfolioPreview, alt: "Screenshot of this portfolio website" },
      { src: portfolioAlt, alt: "Another screenshot of this portfolio website" },
    ],
  },
  {
    id: "notes-app",
    title: "Notes App",
    category: "Frontend",
    context: "Browser utility",
    demo: "https://notes-app-kappa-ruby-64.vercel.app/",
    github: "https://github.com/Pushkar-Chaudhary/notes",
    preview: notesPreview,
    description: "A small notes app for jotting things down, finding them quickly, and keeping them in your browser.",
    overview: "Notes stay saved in the browser, with keyboard shortcuts and color labels.",
    hero: false,
    featured: false,
    tech: ["React", "Tailwind CSS", "LocalStorage API"],
    highlights: [
      "Notes stay saved in your browser, even when you’re offline",
      "Use keyboard shortcuts to add or remove a note",
      "Sort notes at a glance with color labels",
    ],
    status: "Utility",
    year: "2024",
    gallery: [
      { src: notesPreview, alt: "Screenshot of the Notes app" },
      { src: notesAlt, alt: "Another screenshot of the Notes app" },
    ],
  },
];

export function getProject(id) {
  return projects.find((project) => project.id === id) ?? null;
}

export default projects;
