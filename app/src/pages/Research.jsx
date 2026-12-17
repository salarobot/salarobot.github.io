import { FlaskConical, Compass, FolderGit2, Bot } from "lucide-react";
import PageHead from "../components/PageHead";
import Section from "../components/Section";
import Closing from "../components/Closing";
import InterestList from "../components/InterestList";
import RobotGrid from "../components/RobotGrid";
import ProjectEntry from "../components/ProjectEntry";
import { featuredProjects, researchInterests, robots } from "../data/profile";

export default function Research() {
  return (
    <div>
      <PageHead
        icon={FlaskConical}
        eyebrow="Research"
        title="Where learning meets control"
        subtitle="Reinforcement learning for humanoid and mobile robots, from reward design to sim-to-real transfer and dual-arm manipulation."
        stats={[`${researchInterests.length} research areas`, `${featuredProjects.length} selected projects`, `${robots.length} robot platforms`]}
      />

      <Section icon={Compass} eyebrow="Focus areas" title="Research interests">
        <InterestList />
      </Section>

      <Section icon={FolderGit2} eyebrow="Projects" title="Selected research projects">
        <ul className="proj-grid">
          {featuredProjects.map((p) => (
            <ProjectEntry
              key={p.title}
              title={p.title}
              tagline={p.tagline}
              desc={p.desc}
              tags={p.tags}
              cover={p.cover}
              url={p.slug ? `https://github.com/${p.owner}/${p.slug}` : `https://github.com/${p.owner}`}
            />
          ))}
        </ul>
      </Section>

      <Section icon={Bot} eyebrow="In the lab" title="Robot platforms">
        <RobotGrid />
      </Section>

      <Closing text="Interested in this work, or in collaborating?" />
    </div>
  );
}
