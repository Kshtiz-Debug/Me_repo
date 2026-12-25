import { ArrowDown, ArrowUpRight, BriefcaseBusiness, Github, MapPin, Sparkles } from "lucide-react";

import { useProjectDetail } from "./project-detail-context";
import { achievements, profile, projects } from "@/data/portfolio";
import portrait from "@/assets/prakhar-flex-cutout.png";

const orbitCategoryLabels: Record<string, string> = {
  "Health technology": "Health tech",
  "Applied AI · Legal": "AI · Legal",
  "Data · Forecasting": "Forecasting",
  "Client work · Web": "Client web",
};

export function Hero() {
  const { openProject } = useProjectDetail();

  return (
    <section id="top" className="hero-universe relative isolate overflow-hidden">
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow">{profile.role}</p>
        <h1>
          I make ideas
          <br />
          <em>
            work in the <span className="hero-accent">real world.</span>
          </em>
        </h1>
        <p className="hero-intro">
          I’m Prakhar — a software and AI developer turning curious questions into thoughtful,
          useful products.
        </p>
        <div className="hero-actions">
          <a className="button-primary" href="#projects">
            Explore my work <ArrowDown size={15} />
          </a>
          <a className="button-secondary" href={profile.github} target="_blank" rel="noreferrer">
            <Github size={16} /> GitHub
          </a>
        </div>
      </div>

      <div className="hero-seal" aria-label="Build with curiosity, ship with intention">
        <span>BUILD WITH CURIOSITY · SHIP WITH INTENTION</span>
        <Sparkles size={19} fill="currentColor" />
      </div>

      <div
        className="orbit-stage"
        aria-label="Selected work orbiting around Prakhar"
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          const bounds = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty(
            "--pointer-x",
            `${event.clientX - bounds.left - bounds.width / 2}px`,
          );
          event.currentTarget.style.setProperty(
            "--pointer-y",
            `${event.clientY - bounds.top - bounds.height / 2}px`,
          );
          event.currentTarget.style.setProperty(
            "--pointer-rotate-y",
            `${(((event.clientX - bounds.left - bounds.width / 2) / bounds.width) * 8).toFixed(2)}deg`,
          );
          event.currentTarget.style.setProperty(
            "--pointer-rotate-x",
            `${(((bounds.height / 2 - (event.clientY - bounds.top)) / bounds.height) * 6).toFixed(2)}deg`,
          );
        }}
        onPointerLeave={(event) => {
          event.currentTarget.style.setProperty("--pointer-x", "0px");
          event.currentTarget.style.setProperty("--pointer-y", "0px");
          event.currentTarget.style.setProperty("--pointer-rotate-y", "0deg");
          event.currentTarget.style.setProperty("--pointer-rotate-x", "0deg");
        }}
      >
        <svg
          className="orbit-lines"
          viewBox="0 0 1000 500"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <ellipse cx="500" cy="190" rx="390" ry="245" />
          <ellipse cx="500" cy="190" rx="340" ry="180" transform="rotate(-9 500 190)" />
          <path d="M35 83C70 170 113 198 174 211M965 83C930 170 887 198 826 211" />
          <circle cx="35" cy="83" r="2" />
          <circle cx="965" cy="83" r="2" />
        </svg>

        <div className="portrait-orbit">
          <div className="portrait-aura" aria-hidden="true" />
          <div className="portrait-cutout-wrap">
            <img
              className="portrait-cutout-ghost portrait-cutout-ghost-cyan"
              src={portrait}
              alt=""
              aria-hidden="true"
            />
            <img
              className="portrait-cutout-ghost portrait-cutout-ghost-orange"
              src={portrait}
              alt=""
              aria-hidden="true"
            />
            <img
              className="portrait-cutout"
              src={portrait}
              alt="Prakhar Singh"
              fetchPriority="high"
            />
          </div>
        </div>

        <div className="orbit-carousel">
          {projects.slice(0, 6).map((project, index) => (
            <button
              className={`orbit-project orbit-project-${index + 1}`}
              key={project.name}
              onClick={() => openProject(project)}
              aria-label={`Open ${project.name} case study`}
            >
              <span className={`orbit-project-mark mark-${project.visual}`}>
                <span />
              </span>
              <span className="orbit-project-copy">
                <span className="orbit-project-category">
                  {orbitCategoryLabels[project.category] ?? project.category}
                </span>
                <span className="orbit-project-name">{project.name}</span>
                <span className="orbit-project-hint">Open project</span>
              </span>
              <ArrowUpRight className="orbit-project-arrow" size={14} />
            </button>
          ))}
          <a
            className="orbit-project orbit-experience"
            href="#experience"
            aria-label="Explore product and client work experience"
          >
            <span className="orbit-project-mark orbit-mark-experience">
              <BriefcaseBusiness size={15} />
            </span>
            <span className="orbit-project-copy">
              <span className="orbit-project-category">CLIENT WORK</span>
              <span className="orbit-project-name">Products, shipped</span>
              <span className="orbit-project-hint">Meet the builder</span>
            </span>
            <ArrowUpRight className="orbit-project-arrow" size={14} />
          </a>
        </div>
      </div>

      <div className="hero-proof hero-proof-left">
        <span className="proof-rule" />
        <p className="eyebrow">A couple of proud moments</p>
        <strong>{achievements[0]?.title}</strong>
        <span>for AI Smart Timetable Generator · IEEE Winter of Projects</span>
      </div>
      <div className="hero-proof hero-proof-right">
        <span className="proof-star" aria-hidden="true">
          ✳
        </span>
        <strong>{achievements[1]?.title}</strong>
        <span>for ClauseWise · Cognitive-X</span>
      </div>
      <div className="hero-mobile-location">
        <MapPin size={13} /> {profile.location}
      </div>
      <a href="#about" className="hero-scroll" aria-label="Scroll to about">
        <span>More about me</span>
        <span className="scroll-rule" />
      </a>
      <a className="hero-contact" href="#contact">
        Let’s make something <ArrowUpRight size={14} />
      </a>
    </section>
  );
}
