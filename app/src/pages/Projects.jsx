import { useMemo, useState } from "react";
import { FolderGit2, Search } from "lucide-react";
import PageHead from "../components/PageHead";
import ProjectEntry from "../components/ProjectEntry";
import { useGithubRepos } from "../hooks/useGithubRepos";
import { profile, featuredProjects } from "../data/profile";

const USERNAMES = profile.githubAccounts;
const coverBySlug = Object.fromEntries(featuredProjects.filter((p) => p.slug).map((p) => [p.slug.toLowerCase(), p.cover]));
const MEDIA_IMAGES = ["/images/thormang3.png", "/images/unitree-g1.png", "/images/diablo.png"];

export default function Projects() {
  const { repos, loading, error } = useGithubRepos(USERNAMES);
  // Highest star count across every repo (not just the filtered view).
  const topStars = repos ? Math.max(0, ...repos.map((r) => r.stars)) : 0;
  const [owner, setOwner] = useState("all");
  const [lang, setLang] = useState(null);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("recent");

  const languages = useMemo(
    () => Array.from(new Set(repos.map((r) => r.language).filter(Boolean))).sort(),
    [repos],
  );
  const totalStars = useMemo(() => repos.reduce((sum, r) => sum + (r.stars || 0), 0), [repos]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = repos.filter(
      (r) =>
        (owner === "all" || r.owner === owner) &&
        (!lang || r.language === lang) &&
        (!needle || `${r.name} ${r.description || ""} ${r.language || ""} ${r.topics.join(" ")}`.toLowerCase().includes(needle)),
    );
    return sort === "stars"
      ? [...list].sort((a, b) => (b.stars || 0) - (a.stars || 0) || new Date(b.updatedAt) - new Date(a.updatedAt))
      : list; // repos arrive sorted by most recently pushed
  }, [repos, owner, lang, q, sort]);

  const stats = !loading && !error
    ? [`${repos.length} repositories`, `${totalStars} stars`, `${languages.length} languages`]
    : [];

  return (
    <div>
      <PageHead
        icon={FolderGit2}
        eyebrow="Projects"
        title="All projects"
        subtitle="Open-source repositories, listed live from GitHub."
        stats={stats}
        media={(
          <div className="collage" aria-hidden="true">
            {MEDIA_IMAGES.map((src) => <div key={src}><img src={src} alt="" loading="lazy" /></div>)}
          </div>
        )}
      />

      <section>
        <div className="container">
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

          <div className="toolbar">
            <label className="search">
              <Search size={15} strokeWidth={1.5} />
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search repositories" aria-label="Search repositories" />
            </label>
            <div className="sort" role="group" aria-label="Sort repositories">
              <span>Sort</span>
              <button type="button" className={`filter ${sort === "recent" ? "active" : ""}`} onClick={() => setSort("recent")}>Recent</button>
              <button type="button" className={`filter ${sort === "stars" ? "active" : ""}`} onClick={() => setSort("stars")}>Stars</button>
            </div>
          </div>

          {languages.length > 0 && (
            <div className="filters" aria-label="Filter by language">
              {languages.map((l) => (
                <button key={l} type="button" className={`filter ${lang === l ? "active" : ""}`} onClick={() => setLang(lang === l ? null : l)}>
                  {l}
                </button>
              ))}
            </div>
          )}

          {loading && (
            <ul className="proj-grid" style={{ marginTop: 24 }} aria-busy="true" aria-label="Loading repositories">
              {Array.from({ length: 6 }, (_, i) => (
                <li className="proj skeleton" key={i}>
                  <div className="proj-link">
                    <div className="cover" />
                    <div className="proj-body"><span className="sk sk-pill" /><span className="sk sk-title" /><span className="sk sk-line" /><span className="sk sk-line short" /></div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {error && (
            <div className="error-note">
              Couldn't reach the GitHub API right now ({error}). Please visit{" "}
              <a href={`https://github.com/${USERNAMES[0]}`} target="_blank" rel="noreferrer">github.com/{USERNAMES[0]}</a>{" "}
              directly.
            </div>
          )}

          {!loading && !error && (
            filtered.length ? (
              <ul className="proj-grid" style={{ marginTop: 24 }}>
                {filtered.map((r) => (
                  <ProjectEntry
                    key={r.id}
                    title={r.name}
                    tagline={`@${r.owner}`}
                    desc={r.description || "No description provided."}
                    tags={[r.language, ...r.topics].filter(Boolean).slice(0, 4)}
                    url={r.url}
                    stars={r.stars}
                    gold={topStars > 0 && r.stars === topStars}
                    updated={r.updatedAt}
                    cover={coverBySlug[r.name.toLowerCase()] || { icon: "code" }}
                  />
                ))}
              </ul>
            ) : (
              <p className="empty-note">No repositories match your search.</p>
            )
          )}
        </div>
      </section>
    </div>
  );
}
