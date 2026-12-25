import { Award, Code2, Trophy } from "lucide-react";

import { Reveal, Section } from "./Section";
import { achievements } from "@/data/portfolio";

const icons = [Trophy, Award, Code2, Award];

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="Milestones" title="Progress worth noting">
      <div className="achievement-list">
        {achievements.map((item, index) => {
          const Icon = icons[index] ?? Award;
          return (
            <Reveal key={item.title} delay={index * 55}>
              <article className="achievement-row">
                <span className="achievement-icon">
                  <Icon size={17} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
                <span className="achievement-number">0{index + 1}</span>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
