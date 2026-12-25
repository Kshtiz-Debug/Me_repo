import { createContext, useContext } from "react";

import type { Project } from "@/data/portfolio";

export type ProjectExplorerValue = {
  openProject: (project: Project) => void;
};

export const ProjectExplorerContext = createContext<ProjectExplorerValue | null>(null);

export function useProjectDetail() {
  const context = useContext(ProjectExplorerContext);
  if (!context) throw new Error("useProjectDetail must be used within ProjectExplorer");
  return context;
}
