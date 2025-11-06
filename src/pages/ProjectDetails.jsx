import { useParams, Link } from "react-router-dom";
import { PROJECTS } from "../data";

export default function ProjectDetails() {
  const { id } = useParams();
  const project = PROJECTS.find((p) => p.id === Number(id));

  if (!project) return <p>Project not found.</p>;

  return (
    <div className="container">
      <Link
        aria-label="Go back to project list"
        to="/"
        className="back-link"
      >
        ← Back
      </Link>

      <h1>{project.name}</h1>

      <p style={{ marginTop: 20, lineHeight: "1.6", fontSize: "18px" }}>
        {project.description}
      </p>
    </div>
  );
}
