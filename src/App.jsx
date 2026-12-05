import { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import Home from "./views/Home.jsx";
import About from "./views/About.jsx";
import Projects from "./views/Projects.jsx";
import Contact from "./views/Contact.jsx";
import Dashboard from "./views/Dashboard.jsx";
import Guestbook from "./views/Guestbook.jsx";
import IntroLoader from "./components/IntroLoader.jsx";

const pages = {
  "/": {
    title: "Pushkar Chaudhary (@chaucodes) | Frontend Developer & Aspiring Software Engineer",
    description: "Pushkar Chaudhary (@chaucodes) is a frontend developer, aspiring software engineer, and BCA student in Itahari, Nepal, building web applications with React, Node.js, and MongoDB.",
    Component: Home,
  },
  "/about": {
    title: "About | Pushkar Chaudhary (@chaucodes)",
    description: "About Pushkar Chaudhary (@chaucodes): his background in Nepal, the technologies he builds with, what he is learning, and his engineering journey.",
    Component: About,
  },
  "/projects": {
    title: "Projects | Pushkar Chaudhary (@chaucodes)",
    description: "Selected web applications built by Pushkar Chaudhary (@chaucodes) using React, Node.js, Express, MongoDB, and the Gemini API.",
    Component: Projects,
  },
  "/contact": {
    title: "Contact | Pushkar Chaudhary (@chaucodes)",
    description: "Get in touch with Pushkar Chaudhary (@chaucodes) for collaborations, frontend roles, or software projects.",
    Component: Contact,
  },
  "/dashboard": {
    title: "Dashboard | Pushkar Chaudhary (@chaucodes)",
    description: "Live coding time and GitHub contribution activity for Pushkar Chaudhary (@chaucodes).",
    Component: Dashboard,
  },
  "/guestbook": {
    title: "Guestbook | Pushkar Chaudhary (@chaucodes)",
    description: "Leave a note in the guestbook for Pushkar Chaudhary (@chaucodes) using Google or GitHub sign-in.",
    Component: Guestbook,
  },
};

const siteUrl = "https://pushkarchaudhary.com.np";

function updateMeta(path, page) {
  const pageUrl = new URL(path, siteUrl).toString();
  document.title = page.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", pageUrl);
  for (const selector of ['meta[property="og:url"]', 'meta[name="twitter:url"]']) {
    document.querySelector(selector)?.setAttribute("content", pageUrl);
  }
  for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
    document.querySelector(selector)?.setAttribute("content", page.title);
  }
  for (const selector of ['meta[property="og:description"]', 'meta[name="twitter:description"]']) {
    document.querySelector(selector)?.setAttribute("content", page.description);
  }

  const personId = `${siteUrl}/#person`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Pushkar Chaudhary",
        alternateName: ["@chaucodes", "Pushkar Chaudhary (@chaucodes)", "chaucodes"],
        url: siteUrl,
        image: `${siteUrl}/avatar.png`,
        jobTitle: "Frontend Developer & Aspiring Software Engineer",
        description: "Pushkar Chaudhary (@chaucodes) is a frontend developer, aspiring software engineer, and BCA student from Itahari, Nepal, building web applications with React, Node.js, and MongoDB.",
        address: { "@type": "PostalAddress", addressLocality: "Itahari", addressCountry: "NP" },
        email: "pushkarchaudhary256@gmail.com",
        sameAs: ["https://github.com/Pushkar-Chaudhary", "https://www.linkedin.com/in/pushkar-chy/", "https://x.com/pushkar_chau07", "https://www.instagram.com/pushkar.chau/", "https://dly.to/OBuZ1OoFnvu"],
        knowsAbout: ["Frontend Development", "React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Gemini API"],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Pushkar Chaudhary (@chaucodes) Portfolio",
        description: "Personal portfolio and software projects by Pushkar Chaudhary (@chaucodes) in Itahari, Nepal.",
        publisher: { "@id": personId },
        inLanguage: "en-US",
      },
      {
        "@type": path === "/" || path === "/about" ? "ProfilePage" : "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: page.title,
        description: page.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
        inLanguage: "en-US",
      },
    ],
  };
  let schema = document.querySelector('script[type="application/ld+json"]');
  if (!schema) {
    schema = document.createElement("script");
    schema.type = "application/ld+json";
    document.head.append(schema);
  }
  schema.textContent = JSON.stringify(structuredData);
}

export default function App() {
  const currentPath = window.location.pathname === "/home" ? "/" : window.location.pathname;
  const page = pages[currentPath] || pages["/"];
  const Page = page.Component;

  useEffect(() => {
    updateMeta(currentPath, page);
  }, [currentPath, page]);

  return (
    <>
      <IntroLoader isHome={currentPath === "/"} />
      <Navbar activePath={currentPath} />
      <div className="app-shell">
        <Page />
        <Footer isHome={currentPath === "/"} />
      </div>
      <CustomCursor />
    </>
  );
}
