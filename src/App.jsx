import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";

export default function App({ route, View }) {
  const { project, path } = route;

  return (
    <div className="site">
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader activePath={project ? "/projects" : path} />
      <div className="page-flow">
        <View project={project} />
        <SiteFooter />
      </div>
    </div>
  );
}
