import { useMemo, useState } from "react";
import { Github } from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import PageBanner from "../components/PageBanner";
import { useGithubRepos } from "../hooks/useGithubRepos";
import { profile } from "../data/profile";

const USERNAMES = profile.githubAccounts;

export default function Projects() {
  const { repos, loading, error } = useGithubRepos(USERNAMES);
  const [owner, setOwner] = useState("all");
  const [lang, setLang] = useState("all");

  const languages = useMemo(() => {
    const set = new Set(repos.map((r) => r.language).filter(Boolean));
    return ["all", ...Array.from(set)];
  }, [repos]);

  const totalStars = useMemo(() => repos.reduce((sum, r) => sum + (r.stars || 0), 0), [repos]);

  const filtered = repos.filter((r) => {
    const ownerOk = owner === "all" || r.owner === owner;
    const langOk = lang === "all" || r.language === lang;
    return ownerOk && langOk;
  });

  return (
    <div>
      <section className="page-hero">
        <PageBanner icon={Github} />
        <div className="container">
          <div className="section-kicker"><span className="dash" /><Github size={13} strokeWidth={1.6} /> Live from GitHub</div>
          <h1>All projects</h1>
          <p>
            Pulled live from{" "}
            {USERNAMES.map((u, i) => (
              <span key={u}>
                <a href={`https://github.com/${u}`} target="_blank" rel="noreferrer" style={{ color: "var(--navy)", textDecoration: "underline" }}>
                  github.com/{u}
                </a>
                {i < USERNAMES.length - 1 ? " and " : ""}
              </span>
            ))}
            {" "}via the public GitHub API.
          </p>
          {!loading && !error && (
            <div className="hero-stats" style={{ marginTop: 28, paddingTop: 20 }}>
              <div className="stat">
                <div className="num">{repos.length}</div>
                <div className="label">Repositories</div>
              </div>
              <div className="stat">
                <div className="num">{totalStars}</div>
                <div className="label">Total Stars</div>
              </div>
              <div className="stat">
                <div className="num">{languages.length - 1}</div>
                <div className="label">Languages</div>
              </div>
              <div className="stat">
                <div className="num">{USERNAMES.length}</div>
                <div className="label">Accounts</div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section>
        <div className="container">
          <div className="filter-row">
            <span
              className={`filter-chip ${owner === "all" ? "active" : ""}`}
              onClick={() => setOwner("all")}
            >
              All accounts ({repos.length})
            </span>
            {USERNAMES.map((u) => (
              <span
                key={u}
                className={`filter-chip ${owner === u ? "active" : ""}`}
                onClick={() => setOwner(u)}
              >
                @{u} ({repos.filter((r) => r.owner === u).length})
              </span>
            ))}
            {languages.filter((l) => l !== "all").map((l) => (
              <span
                key={l}
                className={`filter-chip ${lang === l ? "active" : ""}`}
                onClick={() => setLang(lang === l ? "all" : l)}
              >
                {l}
              </span>
            ))}
          </div>

          {loading && (
            <div className="loading-row">
              <span className="spinner" /> Fetching repositories from GitHub…
            </div>
          )}

          {error && (
            <div className="error-note">
              Couldn't reach the GitHub API right now ({error}). Please check{" "}
              <a href={`https://github.com/${USERNAMES[0]}`} target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>
                github.com/{USERNAMES[0]}
              </a>{" "}
              directly.
            </div>
          )}

          {!loading && !error && (
            <div className="grid-3">
              {filtered.map((r, i) => (
                <ProjectCard
                  key={r.id}
                  title={r.name}
                  tagline={`@${r.owner}`}
                  desc={r.description || "No description provided."}
                  tags={[r.language, ...r.topics].filter(Boolean).slice(0, 4)}
                  url={r.url}
                  homepage={r.homepage}
                  stars={r.stars}
                  seed={i}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
