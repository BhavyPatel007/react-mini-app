import { useState } from "react";
import { Link } from "react-router-dom";
import { useProjects } from "../hooks/useProjects";
import SearchInput from "../components/SearchInput";

export default function ProjectList() {
  const { projects } = useProjects();
  const [query, setQuery] = useState("");

  const filtered = projects.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="container">
      <h1 id="projects-heading">Projects</h1>

      <SearchInput value={query} onChange={setQuery} />

      <p aria-live="polite" style={{ marginTop: "10px", color: "#666" }}>
        {filtered.length} project{filtered.length !== 1 ? "s" : ""} found
      </p>

      {filtered.length === 0 && <p>No projects found.</p>}

      <ul aria-labelledby="projects-heading">
        {filtered.map((p) => (
          <li key={p.id}>
            <Link to={`/project/${p.id}`}>{p.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
