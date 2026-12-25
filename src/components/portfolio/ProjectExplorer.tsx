import { useMemo, useState, type ReactNode } from "react";
import { ArrowUpRight, Award, ExternalLink } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Project } from "@/data/portfolio";
import { ProjectExplorerContext } from "./project-detail-context";

function formatCategory(category: string) {
  const seen = new Set<string>();

  return category
    .split("·")
    .map((tag) => tag.trim())
    .filter((tag) => {
      const key = tag.toLowerCase();
      if (!tag || seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .join(" · ");
}

export function ProjectExplorer({ children }: { children: ReactNode }) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const value = useMemo(() => ({ openProject: setSelectedProject }), []);

  return (
    <ProjectExplorerContext.Provider value={value}>
      {children}
      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        {selectedProject ? (
          <DialogContent className="case-dialog">
            {selectedProject.screenshot ? (
              <div className={`case-art case-art-screenshot mark-${selectedProject.visual}`}>
                <img
                  src={selectedProject.screenshot}
                  alt={`${selectedProject.name} website preview`}
                />
              </div>
            ) : (
              <div className={`case-art mark-${selectedProject.visual}`} aria-hidden="true">
                <span />
              </div>
            )}
            <DialogHeader className="case-header">
              <p className="eyebrow">
                {formatCategory(selectedProject.category)}
                {selectedProject.year ? (
                  <>
                    {" "}
                    <span>·</span> {selectedProject.year}
                  </>
                ) : null}
              </p>
              <DialogTitle className="case-title">{selectedProject.name}</DialogTitle>
              <DialogDescription className="case-subtitle">
                {selectedProject.subtitle}
              </DialogDescription>
            </DialogHeader>

            {selectedProject.award ? (
              <div className="case-award">
                <Award size={15} /> {selectedProject.award}
              </div>
            ) : null}

            <div className="case-body">
              <section className="case-section">
                <h3>Project overview</h3>
                <p>{selectedProject.overview}</p>
              </section>
              <section className="case-section">
                <h3>What I built</h3>
                <ul>
                  {selectedProject.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </section>
              {selectedProject.stack.length ? (
                <section className="case-section">
                  <h3>Tools, methods & technologies</h3>
                  <div className="skill-pills">
                    {selectedProject.stack.map((item) => (
                      <span className="skill-pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </section>
              ) : null}
              {selectedProject.details && Object.values(selectedProject.details).some(Boolean) ? (
                <section className="case-section">
                  <h3>Architecture, challenges & outcomes</h3>
                  {selectedProject.details.architecture ? (
                    <p>
                      <strong>Architecture</strong> — {selectedProject.details.architecture}
                    </p>
                  ) : null}
                  {selectedProject.details.challenge ? (
                    <p>
                      <strong>Challenge</strong> — {selectedProject.details.challenge}
                    </p>
                  ) : null}
                  {selectedProject.details.outcome ? (
                    <p>
                      <strong>Outcome</strong> — {selectedProject.details.outcome}
                    </p>
                  ) : null}
                </section>
              ) : null}
            </div>

            <div className="case-actions">
              {selectedProject.link ? (
                <a
                  className="button-primary"
                  href={selectedProject.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit live project <ExternalLink size={14} />
                </a>
              ) : null}
              <a
                className="case-github"
                href={selectedProject.github ?? "https://github.com/Kshtiz-Debug"}
                target="_blank"
                rel="noreferrer"
              >
                {selectedProject.github ? "View repository" : "GitHub profile"}{" "}
                <ArrowUpRight size={14} />
              </a>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </ProjectExplorerContext.Provider>
  );
}
