import { useEffect, useState } from "react";

const CACHE_KEY = "gh-repos-cache-v1";
const CACHE_TTL = 1000 * 60 * 30; // 30 minutes

export function useGithubRepos(usernames) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      try {
        const cached = sessionStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Date.now() - parsed.ts < CACHE_TTL) {
            if (!cancelled) {
              setRepos(parsed.data);
              setLoading(false);
            }
            return;
          }
        }
      } catch {
        // ignore cache errors
      }

      try {
        const results = await Promise.all(
          usernames.map(async (user) => {
            const res = await fetch(
              `https://api.github.com/users/${user}/repos?sort=updated&per_page=100`
            );
            if (!res.ok) throw new Error(`GitHub API error for ${user}: ${res.status}`);
            const data = await res.json();
            return data
              .filter((r) => !r.fork)
              .map((r) => ({
                id: `${user}/${r.name}`,
                owner: user,
                name: r.name,
                description: r.description,
                language: r.language,
                stars: r.stargazers_count,
                url: r.html_url,
                homepage: r.homepage,
                updatedAt: r.pushed_at,
                topics: r.topics || [],
              }));
          })
        );
        const merged = results.flat().sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
        if (!cancelled) {
          setRepos(merged);
          setLoading(false);
        }
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: merged }));
        } catch {
          // ignore storage errors
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [usernames]);

  return { repos, loading, error };
}
