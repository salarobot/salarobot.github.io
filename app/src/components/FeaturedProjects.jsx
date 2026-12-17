import ProjectEntry from "./ProjectEntry";
import { useGithubRepos } from "../hooks/useGithubRepos";
import { profile, featuredProjects } from "../data/profile";

// Curated projects, enriched with live star counts when the GitHub API answers.
// The most-starred repo (across all accounts) gets the gold treatment.
export default function FeaturedProjects({ limit }) {
  const { repos } = useGithubRepos(profile.githubAccounts);
  const topStars = Math.max(0, ...repos.map((r) => r.stars));
  const starsFor = (p) =>
    p.slug ? repos.find((r) => r.id.toLowerCase() === `${p.owner}/${p.slug}`.toLowerCase())?.stars : undefined;

  return (
    <ul className="proj-grid">
      {featuredProjects.slice(0, limit).map((p) => {
        const stars = starsFor(p);
        return (
          <ProjectEntry
            key={p.title}
            title={p.title}
            tagline={p.tagline}
            desc={p.desc}
            tags={p.tags}
            cover={p.cover}
            stars={stars}
            gold={topStars > 0 && stars === topStars}
            url={p.slug ? `https://github.com/${p.owner}/${p.slug}` : `https://github.com/${p.owner}`}
          />
        );
      })}
    </ul>
  );
}
