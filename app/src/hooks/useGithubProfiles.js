import { useEffect, useState } from "react";

const CACHE_KEY = "gh-profiles-cache-v2";
const CACHE_TTL = 1000 * 60 * 30; // 30 minutes

export function useGithubProfiles(usernames) {
  const [accounts, setAccounts] = useState([]);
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
              setAccounts(parsed.data);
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
          usernames.map(async (username) => {
            const [userRes, repoRes] = await Promise.all([
              fetch(`https://api.github.com/users/${username}`),
              fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=1`),
            ]);
            if (!userRes.ok) throw new Error(`GitHub API error for ${username}: ${userRes.status}`);
            const user = await userRes.json();
            const repos = repoRes.ok ? await repoRes.json() : [];
            return {
              username,
              name: user.name,
              bio: user.bio,
              avatar: user.avatar_url,
              publicRepos: user.public_repos,
              followers: user.followers,
              following: user.following,
              url: user.html_url,
              lastProjectDate: repos[0]?.pushed_at || null,
              lastProjectName: repos[0]?.name || null,
            };
          })
        );
        if (!cancelled) {
          setAccounts(results);
          setLoading(false);
        }
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: results }));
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

  return { accounts, loading, error };
}
