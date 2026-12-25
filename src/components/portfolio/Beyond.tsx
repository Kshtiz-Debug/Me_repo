import {
  ArrowUpRight,
  BookOpen,
  Camera,
  Clapperboard,
  Footprints,
  GraduationCap,
  Instagram,
  Sparkles,
  Trophy,
  type LucideIcon,
} from "lucide-react";

import { Reveal, Section } from "./Section";
import { beyondStories, photography } from "@/data/portfolio";

const storyIcons: Record<(typeof beyondStories)[number]["icon"], LucideIcon> = {
  creative: Clapperboard,
  campus: GraduationCap,
  community: Sparkles,
  chess: Trophy,
  movement: Footprints,
};

export function Beyond() {
  return (
    <Section id="beyond" eyebrow="Beyond the work" title="The person behind the projects.">
      <p className="section-intro">
        Curiosity doesn’t stop at a screen. I make things, move, compete, and keep learning in
        whatever space I find myself.
      </p>

      <div className="beyond-stories">
        {beyondStories.map((story, index) => {
          const Icon = storyIcons[story.icon];
          return (
            <Reveal key={story.title} delay={index * 55}>
              <article className="beyond-story">
                <div className="beyond-story-top">
                  <span className="beyond-story-icon">
                    <Icon size={17} />
                  </span>
                  <span className="eyebrow">{story.eyebrow}</span>
                </div>
                <h3>{story.title}</h3>
                <p>{story.description}</p>
                <div className="beyond-story-bottom">
                  <span>{story.detail}</span>
                  {"link" in story && story.link ? (
                    <a
                      className="text-action"
                      href={story.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Open Prakhar's Chess.com profile"
                    >
                      Challenge me <ArrowUpRight size={14} />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <div className="photography-heading">
        <Reveal>
          <div className="photography-title">
            <span className="photography-icon">
              <Camera size={18} />
            </span>
            <div>
              <p className="eyebrow">Photography · @become_the.best1</p>
              <h3>Small moments, noticed.</h3>
            </div>
          </div>
          <p>
            I grew this photography page to a personal peak of 500 followers through my own posts
            and promotion. These are a few frames from the account; each opens its original post.
          </p>
          <a
            className="text-action photography-profile-link"
            href="https://www.instagram.com/become_the.best1/"
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={15} /> Visit the photography page <ArrowUpRight size={14} />
          </a>
        </Reveal>
      </div>

      <div className="photo-gallery" aria-label="Selected photography from Instagram">
        {photography.map((photo, index) => (
          <Reveal
            key={photo.postUrl}
            delay={index * 50}
            className={`photo-tile photo-tile-${photo.layout}`}
          >
            <a
              className="photo-frame"
              href={photo.postUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${photo.caption}; view original Instagram post`}
            >
              <img src={photo.image} alt={photo.alt} loading="lazy" decoding="async" />
              <span className="photo-caption">
                <span>{photo.caption}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="beyond-signoff">
          <BookOpen size={19} aria-hidden="true" />
          <p>
            <span>My best project is me.</span>
            Still learning, showing up, and building the next version.
          </p>
          <Trophy size={18} aria-hidden="true" />
        </div>
      </Reveal>
    </Section>
  );
}
