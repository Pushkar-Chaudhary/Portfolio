export default function Crumbs({ name, parent }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
      {parent && <><a href={parent.path}>{parent.name}</a> <span aria-hidden="true">/</span>{" "}</>}
      <span aria-current="page">{name}</span>
    </nav>
  );
}
