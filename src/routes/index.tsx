import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/portfolio/About";
import { Achievements } from "@/components/portfolio/Achievements";
import { Beyond } from "@/components/portfolio/Beyond";
import { Contact } from "@/components/portfolio/Contact";
import { Experience } from "@/components/portfolio/Experience";
import { Footer } from "@/components/portfolio/Footer";
import { Hero } from "@/components/portfolio/Hero";
import { Nav } from "@/components/portfolio/Nav";
import { PSBot } from "@/components/portfolio/PSBot";
import { Projects } from "@/components/portfolio/Projects";
import { ProjectExplorer } from "@/components/portfolio/ProjectExplorer";
import { Skills } from "@/components/portfolio/Skills";

const title = "Prakhar Singh — AI Product Developer";
const description =
  "Portfolio of Prakhar Singh, an AI Product Developer pursuing Computer Science at BMSIT&M and Data Science at IIT Madras, building applied AI, backend products, and creative work.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ProjectExplorer>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Beyond />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <PSBot />
    </ProjectExplorer>
  );
}
