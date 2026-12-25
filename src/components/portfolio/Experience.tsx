import { ArrowUpRight, BriefcaseBusiness, Sparkles } from "lucide-react";

import { Reveal, Section } from "./Section";
import { experience } from "@/data/portfolio";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Work & collaboration" title="Built for the real world">
      <div className="experience-layout">
        <Reveal>
          <div className="experience-lead">
            <span className="experience-mark">
              <BriefcaseBusiness size={19} />
            </span>
            <div>
              <p className="eyebrow">AI engineering · Product delivery</p>
              <h3>Applied AI, built for real workflows.</h3>
              <p className="experience-intro">
                Experience spans freelance product delivery and AI engineering work with clients and
                startups.
              </p>
            </div>
          </div>
        </Reveal>
        <div className="experience-timeline">
          {experience.map((job, index) => (
            <Reveal key={job.role} delay={index * 80}>
              <article className="timeline-entry">
                <span className="timeline-node" />
                <div className="timeline-heading">
                  <div>
                    <span className="experience-kind">{job.kind}</span>
                    <h3>{job.role}</h3>
                    <p>{job.company}</p>
                  </div>
                  <span className="timeline-years">{job.years}</span>
                </div>
                {job.bullets.length ? (
                  <ul>
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
                {job.relatedProject ? (
                  <a
                    className="text-action"
                    href={"link" in job ? job.link : "#projects"}
                    {...("link" in job ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    Visit restaurant website <ArrowUpRight size={14} />
                  </a>
                ) : null}
              </article>
            </Reveal>
          ))}
          <div className="experience-foot">
            <Sparkles size={14} /> Personal projects and team achievements are highlighted
            separately.
          </div>
        </div>
      </div>
    </Section>
  );
}
