import { useState, useEffect } from "react";
import { PROJECTS } from "../data";

export function useProjects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const timeout = setTimeout(() => setProjects(PROJECTS), 200);
    return () => clearTimeout(timeout);
  }, []);

  return { projects };
}
