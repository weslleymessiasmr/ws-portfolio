import { useMemo } from "react";
import projects from "../models/projects.js";

export function useProjects() {
  return useMemo(
    () =>
      projects.map((project, i) => ({
        ...project,
        index: String(i + 1).padStart(2, "0"),
        hasDemo: Boolean(project.demo),
        hasImage: Boolean(project.image),
        thumbHint: `screenshot do projeto ${i + 1}`
      })),
    []
  );
}

export default useProjects;
