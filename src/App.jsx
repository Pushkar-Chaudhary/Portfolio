import { useEffect } from "react";
import SiteHeader from "./components/SiteHeader.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import Home from "./views/Home.jsx";
import About from "./views/About.jsx";
import Projects from "./views/Projects.jsx";
import ProjectCase from "./views/ProjectCase.jsx";
import Experiments from "./views/Experiments.jsx";
import Stack from "./views/Stack.jsx";
import Contact from "./views/Contact.jsx";
import Dashboard from "./views/Dashboard.jsx";
import Guestbook from "./views/Guestbook.jsx";
import NotFound from "./views/NotFound.jsx";
import { getProject } from "./data/projects.js";
import { SITE_URL, identity, sameAs } from "./data/site.js";

const pages = {
  "/": {
    title: "Pushkar Chaudhary — Frontend developer in Itahari",
    description: "Personal portfolio of Pushkar Chaudhary (@chaucodes), a frontend developer, aspiring software engineer, and BCA student in Itahari, Nepal.",
    Component: Home,
  },
  "/about": {
    title: "About | Pushkar Chaudhary",
    description: "About Pushkar Chaudhary (@chaucodes): background in Itahari, Nepal, the way he builds software, education, and what he is learning.",
    Component: About,
  },
  "/projects": {
    title: "Projects | Pushkar Chaudhary",
    description: "Editorial archive of web applications built by Pushkar Chaudhary, including Aafno Kura, Career Sathi, Sajilo Blog, and Sajilo Pasal.",
    Component: Projects,
  },
  "/experiments": {
    title: "Experiments | Pushkar Chaudhary",
    description: "Smaller interface experiments and utilities by Pushkar Chaudhary, including Wishly and the Notes app.",
    Component: Experiments,
  },
  "/stack": {
    title: "Stack | Pushkar Chaudhary",
    description: "A typographic index of the languages, frameworks, databases, and tools Pushkar Chaudhary actually uses.",
    Component: Stack,
  },
  "/contact": {
    title: "Contact | Pushkar Chaudhary",
    description: "Email, social profiles, and a working contact form for Pushkar Chaudhary (@chaucodes) in Itahari, Nepal.",
    Component: Contact,
  },
  "/dashboard": {
    title: "Activity | Pushkar Chaudhary",
    description: "Coding time and GitHub contribution activity for Pushkar Chaudhary (@chaucodes).",
    Component: Dashboard,
  },
  "/guestbook": {
    title: "Guestbook | Pushkar Chaudhary",
    description: "Leave a note in the guestbook for Pushkar Chaudhary (@chaucodes) using Google or GitHub sign-in.",
    Component: Guestbook,
  },
};

function normalizePath(pathname) {
  if (pathname === "/home") return "/";
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname;
}

function resolveRoute(pathname) {
  const path = normalizePath(pathname);
  const projectMatch = path.match(/^\/projects\/([^/]+)$/);
  if (projectMatch) {
    const project = getProject(decodeURIComponent(projectMatch[1]));
    return { path, project, page: project ? null : null, missing: !project };
  }
  const page = pages[path];
  return { path, project: null, page, missing: !page };
}

function setMeta(selector, attribute, value) {
  document.querySelector(selector)?.setAttribute(attribute, value);
}

function updateMeta(route) {
  const { path, project, page } = route;
  const title = project
    ? `${project.title} | Pushkar Chaudhary`
    : page?.title || "Page not found | Pushkar Chaudhary";
  const description = project
    ? `${project.title}: ${project.description} Built by Pushkar Chaudhary with ${project.tech.join(", ")}.`
    : page?.description || "This address is not part of Pushkar Chaudhary’s portfolio.";
  const pageUrl = new URL(route.missing && !project ? path : path, SITE_URL).toString();

  document.title = title;
  setMeta('meta[name="description"]', "content", description);
  setMeta('link[rel="canonical"]', "href", pageUrl);
  for (const selector of ['meta[property="og:url"]', 'meta[name="twitter:url"]']) {
    setMeta(selector, "content", pageUrl);
  }
  for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
    setMeta(selector, "content", title);
  }
  for (const selector of ['meta[property="og:description"]', 'meta[name="twitter:description"]']) {
    setMeta(selector, "content", description);
  }

  const personId = `${SITE_URL}/#person`;
  const graph = [
    {
      "@type": "Person",
      "@id": personId,
      name: identity.name,
      alternateName: [identity.handle, "Pushkar Chaudhary (@chaucodes)", "chaucodes"],
      url: SITE_URL,
      image: `${SITE_URL}/avatar.png`,
      jobTitle: identity.positioning,
      description: `${identity.name} (${identity.handle}) is a ${identity.role.toLowerCase()} from ${identity.location}, building web applications with React, Node.js, and MongoDB.`,
      address: { "@type": "PostalAddress", addressLocality: "Itahari", addressCountry: "NP" },
      email: identity.email,
      sameAs,
      knowsAbout: ["Frontend Development", "React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Gemini API"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Pushkar Chaudhary",
      description: "Personal portfolio and software projects by Pushkar Chaudhary (@chaucodes) in Itahari, Nepal.",
      publisher: { "@id": personId },
      inLanguage: "en-US",
    },
    {
      "@type": path === "/" || path === "/about" ? "ProfilePage" : "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": personId },
      inLanguage: "en-US",
    },
  ];

  if (project) {
    graph.push({
      "@type": "CreativeWork",
      "@id": `${pageUrl}#work`,
      name: project.title,
      headline: project.title,
      description: project.description,
      url: pageUrl,
      dateCreated: project.year,
      creator: { "@id": personId },
      author: { "@id": personId },
      keywords: project.tech.join(", "),
      sameAs: [project.demo, project.github].filter(Boolean),
    });
  }

  let schema = document.querySelector('script[type="application/ld+json"]');
  if (!schema) {
    schema = document.createElement("script");
    schema.type = "application/ld+json";
    document.head.append(schema);
  }
  schema.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

export default function App() {
  const pathname = normalizePath(window.location.pathname);
  const route = resolveRoute(pathname);
  const navPath = route.project ? "/projects" : route.page ? route.path : "";

  useEffect(() => {
    updateMeta(resolveRoute(pathname));

    const main = document.getElementById("main");
    if (!main || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const items = main.querySelectorAll(
      "section, header.page-intro, article, .archive-entry, .experiment, .stack-group, .school-row, .timeline li, .interest-list > div, .case-block, .case-side, .meta-row, .contact-form, .channel-list, .fact-row",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -5% 0px" },
    );
    items.forEach((el, index) => {
      el.classList.add("rv");
      el.style.transitionDelay = `${Math.min(index % 6, 5) * 45}ms`;
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  let content = <NotFound />;
  if (route.project) content = <ProjectCase project={route.project} />;
  else if (route.page) {
    const Page = route.page.Component;
    content = <Page />;
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader activePath={navPath} />
      <div className="app-shell">
        {content}
        <SiteFooter />
      </div>
    </>
  );
}
