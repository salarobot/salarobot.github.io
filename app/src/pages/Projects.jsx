import { useMemo, useState } from "react";
import { Github } from "lucide-react";
import PageHead from "../components/PageHead";
import ProjectEntry from "../components/ProjectEntry";
import { useGithubRepos } from "../hooks/useGithubRepos";
import { profile } from "../data/profile";

const USERNAMES = profile.githubAccounts;

export default function Projects() {
  const { repos, loading, error } = useGithubRepos(USERNAMES);
  const [owner, setOwner] = useState("all");
  const [lang, setLang] = useState(null);

  const languages = useMemo(
    () => Array.from(new Set(repos.map((r) => r.language).filter(Boolean))).sort(),
    [repos],
  );
  const totalStars = useMemo(() => repos.reduce((sum, r) => sum + (r.stars || 0), 0), [repos]);

  const filtered = repos.filter(
    (r) => (owner === "all" || r.owner === owner) && (!lang || r.language === lang),
  );

  const stats = !loading && !error
    ? [`${repos.length} repositories`, `${totalStars} stars`, `${languages.length} languages`]
    : [];

  return (
    <div>
      <PageHead
        icon={Github}
        eyebrow="Projects"
        title="All projects"
        subtitle="Open-source repositories, listed live from GitHub."
        stats={stats}
      />

      <section>
        <div className="container narrow">
          <nav className="tabs" aria-label="Filter by account">
            <button type="button" className={`tab ${owner === "all" ? "active" : ""}`} onClick={() => setOwner("all")}>
              All<sup>{repos.length}</sup>
            </button>
            {USERNAMES.map((u) => (
              <button key={u} type="button" className={`tab ${owner === u ? "active" : ""}`} onClick={() => setOwner(u)}>
                @{u}<sup>{repos.filter((r) => r.owner === u).length}</sup>
              </button>
            ))}
          </nav>

          {languages.length > 0 && (
            <div className="filters" aria-label="Filter by language">
              {languages.map((l) => (
                <button key={l} type="button" className={`filter ${lang === l ? "active" : ""}`} onClick={() => setLang(lang === l ? null : l)}>
                  {l}
                </button>
              ))}
            </div>
          )}

          {loading && <div className="loading-row"><span className="spinner" /> Fetching repositories from GitHub…</div>}

          {error && (
            <div className="error-note">
              Couldn't reach the GitHub API right now ({error}). Please visit{" "}
              <a href={`https://github.com/${USERNAMES[0]}`} target="_blank" rel="noreferrer">github.com/{USERNAMES[0]}</a>{" "}
              directly.
            </div>
          )}

          {!loading && !error && (
            filtered.length ? (
              <ul style={{ marginTop: 12 }}>
                {filtered.map((r) => (
                  <ProjectEntry
                    key={r.id}
                    title={r.name}
                    tagline={`@${r.owner}`}
                    desc={r.description || "No description provided."}
                    tags={[r.language, ...r.topics].filter(Boolean).slice(0, 4)}
                    url={r.url}
                    stars={r.stars}
                    updated={r.updatedAt}
                  />
                ))}
              </ul>
            ) : (
              <p className="empty-note">No repositories match this filter.</p>
            )
          )}
        </div>
      </section>
    </div>
  );
}
