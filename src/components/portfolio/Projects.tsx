import { ArrowUpRight, ExternalLink, Trophy } from "lucide-react";

import { Reveal, Section } from "./Section";
import { useProjectDetail } from "./project-detail-context";
import { projects } from "@/data/portfolio";

export function Projects() {
  const { openProject } = useProjectDetail();

  return (
    <Section id="projects" eyebrow="Selected work / 2024—25" title="Ideas, made tangible">
      <p className="section-intro">
        A collection of products, experiments, and client work. Each one started with a problem
        worth solving.
      </p>
      <div className="project-grid">
        {projects.map((project, index) => (
          <Reveal
            key={project.name}
            delay={index * 45}
            className={index === 0 || index === 3 ? "project-wide" : ""}
          >
            <article className={`project-card project-card-${project.visual}`}>
              <button
                type="button"
                className={`project-art mark-${project.visual}`}
                onClick={() => openProject(project)}
                aria-label={`Open ${project.name} case study`}
              >
                {project.screenshot ? (
                  <img
                    className="project-screenshot"
                    src={project.screenshot}
                    alt={`${project.name} website preview`}
                  />
                ) : (
                  <span className="art-center">
                    <span />
                  </span>
                )}
                <span className="art-open">
                  <ArrowUpRight size={16} />
                </span>
              </button>
              <div className="project-info">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="eyebrow">{project.category}</p>
                    <button className="project-name" onClick={() => openProject(project)}>
                      {project.name}
                    </button>
                  </div>
                  {project.award ? (
                    <span className="project-award">
                      <Trophy size={12} /> Awarded
                    </span>
                  ) : null}
                </div>
                <p className="project-description">{project.subtitle}</p>
                {project.stack.length ? (
                  <div className="project-stack">
                    {project.stack.slice(0, 5).map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                ) : null}
                <div className="project-actions">
                  <button className="text-action" onClick={() => openProject(project)}>
                    Open case study <ArrowUpRight size={14} />
                  </button>
                  {project.link ? (
                    <a
                      className="text-action text-action-muted"
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live <ExternalLink size={13} />
                    </a>
                  ) : null}
                  {project.github ? (
                    <a
                      className="text-action text-action-muted"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub <ExternalLink size={13} />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
