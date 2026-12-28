import { getProject } from "./data/projects.js";
import projects from "./data/projects.js";
import { SITE_URL, identity, questions, services, socialChannels, storeys } from "./data/site.js";

const pages = {
  "/": {
    title: "Pushkar Chaudhary | Full-Stack Developer in Itahari, Nepal",
    description: "Full-stack developer in Itahari, Nepal. Pushkar Chaudhary designs, builds and deploys complete web products: interface, API, database and AI.",
    load: () => import("./views/Home.jsx"),
  },
  "/projects": {
    title: "Projects by Pushkar Chaudhary | Full-stack web apps from Nepal",
    name: "Projects",
    description: "Case studies of web apps built in Nepal: Aafno Kura, Career Sathi, Sajilo Pasal, Sajilo Blog, GetMeChiya and more, with architecture and source code.",
    load: () => import("./views/Projects.jsx"),
  },
  "/about": {
    title: "About Pushkar Chaudhary | Full-Stack Developer, Itahari",
    name: "About",
    description: "Pushkar Chaudhary is a full-stack developer and BCA student in Itahari, Sunsari. How the work gets done, and the path from a first notes app to full products.",
    load: () => import("./views/About.jsx"),
  },
  "/services": {
    title: "Web Developer in Itahari, Nepal | Services by Pushkar Chaudhary",
    name: "Services",
    description: "Website and software development in Itahari, Sunsari: business websites, online shops with eSewa, custom web apps, APIs and AI features.",
    load: () => import("./views/Services.jsx"),
  },
  "/stack": {
    title: "Technical Stack | Pushkar Chaudhary, Full-Stack Developer",
    name: "Stack",
    description: "The tools Pushkar Chaudhary uses for frontend, backend, security, AI, databases and deployment, each linked to the project where it was used.",
    load: () => import("./views/Stack.jsx"),
  },
  "/experiments": {
    title: "Experiments | Pushkar Chaudhary",
    name: "Experiments",
    description: "Working pieces taken from real projects: encrypt a message in your browser, break an AI fallback chain, and swing Devanagari letters in 3D.",
    load: () => import("./views/Experiments.jsx"),
  },
  "/contact": {
    title: "Contact Pushkar Chaudhary | Developer in Itahari, Nepal",
    name: "Contact",
    description: "Contact Pushkar Chaudhary, a full-stack developer in Itahari, Nepal, by email, message form or social profiles.",
    load: () => import("./views/Contact.jsx"),
  },
  "/dashboard": {
    title: "Coding Activity | Pushkar Chaudhary",
    name: "Activity",
    unlisted: true,
    description: "Live visitors, coding time from WakaTime, and GitHub contributions for Pushkar Chaudhary.",
    load: () => import("./views/Dashboard.jsx"),
  },
  "/guestbook": {
    title: "Guestbook | Pushkar Chaudhary",
    name: "Guestbook",
    description: "Sign Pushkar Chaudhary’s guestbook with a Google or GitHub account.",
    load: () => import("./views/Guestbook.jsx"),
  },
};

const missing = {
  title: "Page not found | Pushkar Chaudhary",
  description: "This address is not part of Pushkar Chaudhary’s portfolio.",
  load: () => import("./views/NotFound.jsx"),
};

/** Pages that work but are left out of search and the sitemap. */
export const unlistedPaths = Object.keys(pages).filter((path) => pages[path].unlisted);

export const routePaths = [
  ...Object.keys(pages),
  ...projects.map((project) => `/projects/${project.id}`),
];

/** "Social platform" becomes "social platform", but "AI companion" stays. */
const midSentence = (text) => (/^[A-Z]{2}/.test(text) ? text : text[0].toLowerCase() + text.slice(1));

function normalizePath(pathname) {
  if (pathname === "/home") return "/";
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
}

export function resolveRoute(pathname) {
  const path = normalizePath(pathname);
  const slug = path.match(/^\/projects\/([^/]+)$/)?.[1];
  const project = slug ? getProject(slug) : null;
  if (project) {
    return {
      path,
      project,
      title: `${project.title}: ${midSentence(project.kind)} by Pushkar Chaudhary`,
      name: project.title,
      description: project.description,
      load: () => import("./views/ProjectCase.jsx"),
    };
  }
  const page = pages[path];
  return page ? { path, project: null, ...page } : { path, project: null, notFound: true, ...missing };
}

const absolute = (path) => new URL(path, SITE_URL).toString();

export function structuredData(route) {
  const url = absolute(route.path);
  const person = { "@id": `${SITE_URL}/#person` };
  const website = { "@id": `${SITE_URL}/#website` };
  const isProfile = route.path === "/" || route.path === "/about";
  const image = route.project?.gallery[0] ? absolute(route.project.gallery[0].src) : absolute("/og.jpg");

  const graph = [
    {
      "@type": "Person",
      ...person,
      name: identity.name,
      alternateName: "chaucodes",
      url: `${SITE_URL}/`,
      image: absolute("/avatar.png"),
      jobTitle: identity.role,
      description: "Full-stack developer from Itahari, Nepal, who designs, builds and deploys complete web products.",
      email: `mailto:${identity.email}`,
      homeLocation: {
        "@type": "Place",
        name: identity.location,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Itahari",
          addressRegion: "Koshi Province",
          addressCountry: "NP",
        },
      },
      alumniOf: { "@type": "EducationalOrganization", name: "Sushma Godawari College", address: "Itahari, Nepal" },
      knowsAbout: storeys.map((storey) => storey.practice),
      sameAs: socialChannels.map((channel) => channel.url),
    },
    {
      "@type": "WebSite",
      ...website,
      url: `${SITE_URL}/`,
      name: identity.name,
      alternateName: "Pushkar Chaudhary, Full-Stack Developer",
      publisher: person,
      inLanguage: "en",
    },
    {
      "@type": isProfile ? "ProfilePage" : route.path === "/contact" ? "ContactPage" : route.path === "/projects" ? "CollectionPage" : "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: route.title,
      description: route.description,
      isPartOf: website,
      [isProfile ? "mainEntity" : "about"]: route.project ? { "@id": `${url}#work` } : person,
      primaryImageOfPage: { "@type": "ImageObject", url: image },
      ...(route.path !== "/" && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
      inLanguage: "en",
    },
  ];

  if (route.path !== "/") {
    const trail = [{ name: "Home", path: "/" }];
    if (route.project) trail.push({ name: "Projects", path: "/projects" });
    trail.push({ name: route.name, path: route.path });
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: trail.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: absolute(item.path),
      })),
    });
  }

  if (route.path === "/projects") {
    graph.push({
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
        url: absolute(`/projects/${project.id}`),
      })),
    });
  }

  if (route.path === "/services") {
    for (const service of services) {
      graph.push({
        "@type": "Service",
        name: service.title,
        description: service.text,
        provider: person,
        areaServed: [
          { "@type": "City", name: "Itahari" },
          { "@type": "AdministrativeArea", name: "Sunsari" },
          { "@type": "Country", name: "Nepal" },
        ],
      });
    }
    graph.push({
      "@type": "FAQPage",
      mainEntity: questions.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }

  if (route.project) {
    const { project } = route;
    graph.push({
      "@type": "SoftwareApplication",
      "@id": `${url}#work`,
      name: project.title,
      description: project.description,
      url: project.demo,
      mainEntityOfPage: { "@id": `${url}#webpage` },
      applicationCategory: project.category,
      operatingSystem: "Web",
      dateCreated: project.year,
      image,
      author: person,
      creator: person,
      keywords: project.tech.join(", "),
      ...(project.github && { sameAs: project.github }),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function headFor(route) {
  const lead = route.project?.gallery[0];
  return {
    title: route.title,
    description: route.description,
    url: absolute(route.path),
    robots: route.notFound ? "noindex" : route.unlisted ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    type: route.path === "/" || route.path === "/about" ? "profile" : route.project ? "article" : "website",
    image: lead
      ? { url: absolute(lead.src), width: lead.width, height: lead.height, alt: lead.alt }
      : { url: absolute("/og.jpg"), width: 1200, height: 630, alt: "Pushkar Chaudhary, full-stack developer in Itahari, Nepal, shown as a 3D avatar on the chair beside a wooden desk" },
    pictures: route.project ? route.project.gallery.map((image) => absolute(image.src)) : route.path === "/" ? [absolute("/avatar.png"), absolute("/og.jpg")] : [],
    schema: structuredData(route),
  };
}
