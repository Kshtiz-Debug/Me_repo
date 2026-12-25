import { Braces, Database, Network, Sparkles, Wrench, type LucideIcon } from "lucide-react";

import { Reveal, Section } from "./Section";
import { skillGroups } from "@/data/portfolio";

const icons: LucideIcon[] = [Braces, Network, Sparkles, Database, Wrench];

export function Skills() {
  return (
    <Section id="skills" eyebrow="Tools of the trade" title="A practical toolkit">
      <p className="section-intro">
        A working set of tools for taking ideas from data and models to dependable products.
      </p>
      <div className="skills-map">
        {skillGroups.map((group, index) => {
          const Icon = icons[index] ?? Wrench;
          return (
            <Reveal key={group.title} delay={index * 65}>
              <article className="skill-group">
                <div className="skill-group-head">
                  <span className="skill-group-icon">
                    <Icon size={17} />
                  </span>
                  <span className="skill-group-index">0{index + 1}</span>
                </div>
                <h3>{group.title}</h3>
                <div className="skill-pills">
                  {group.items.map((item) => (
                    <span className="skill-pill" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
      <div className="skills-footnote">
        <span /> Always learning. Always building.
      </div>
    </Section>
  );
}
