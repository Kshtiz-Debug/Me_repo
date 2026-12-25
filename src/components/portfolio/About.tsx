import { ArrowDownRight, GraduationCap, Sparkles } from "lucide-react";

import { Reveal, Section } from "./Section";
import { education, profile } from "@/data/portfolio";

const disciplines = [
  { index: "01", name: "Product engineering", note: "From first sketch to shipped experience" },
  { index: "02", name: "Applied intelligence", note: "Useful AI, not AI for its own sake" },
  { index: "03", name: "Systems thinking", note: "Data, APIs, and the details between" },
];

export function About() {
  return (
    <Section id="about" eyebrow="A little context" title="Curious by default. Builder by choice.">
      <div className="about-layout">
        <Reveal>
          <div className="about-statement">
            <span className="about-quote-mark">“</span>
            <p>{profile.summary}</p>
            <div className="about-signoff">
              <Sparkles size={14} /> Thoughtful software, built end to end.
            </div>
          </div>
          <div className="about-disciplines">
            {disciplines.map((item) => (
              <div className="discipline-row" key={item.index}>
                <span className="discipline-index">{item.index}</span>
                <span className="discipline-name">{item.name}</span>
                <span className="discipline-note">{item.note}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="education-stack">
          <p className="eyebrow mb-4">Education</p>
          {education.map((item, index) => (
            <Reveal key={item.degree} delay={index * 100}>
              <article className="education-card">
                <div className="education-topline">
                  <span className="education-icon">
                    <GraduationCap size={17} />
                  </span>
                  <span className="education-years">{item.years}</span>
                </div>
                <h3>{item.degree}</h3>
                <p>{item.school}</p>
                <span className="education-place">{item.place}</span>
              </article>
            </Reveal>
          ))}
          <a className="about-next-link" href="#experience">
            How I put it to work <ArrowDownRight size={15} />
          </a>
        </div>
      </div>
    </Section>
  );
}
