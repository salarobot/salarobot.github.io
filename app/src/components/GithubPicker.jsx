import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Github, X, FolderGit2, Clock } from "lucide-react";
import { useGithubProfiles } from "../hooks/useGithubProfiles";
import { profile } from "../data/profile";

function formatDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function GithubModal({ onClose }) {
  const { accounts, loading, error } = useGithubProfiles(profile.githubAccounts);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return createPortal(
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal-panel" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div className="modal-title"><Github size={17} strokeWidth={1.7} /> Choose a GitHub account</div>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} strokeWidth={1.8} />
          </button>
        </div>

        {loading && <div className="loading-row"><span className="spinner" /> Fetching accounts…</div>}
        {error && <div className="error-note">Couldn't reach the GitHub API ({error}).</div>}

        {!loading && !error && (
          <div className="gh-account-list">
            {accounts.map((a) => (
              <a key={a.username} className="gh-account-card" href={a.url} target="_blank" rel="noreferrer">
                <img className="gh-avatar" src={a.avatar} alt={a.username} />
                <div className="gh-account-meta">
                  <div className="gh-username">@{a.username}</div>
                  <div className="gh-stat"><FolderGit2 size={13} strokeWidth={1.6} /> {a.publicRepos} public projects</div>
                  <div className="gh-stat"><Clock size={13} strokeWidth={1.6} /> Last update {formatDate(a.lastProjectDate)}</div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

export default function GithubPicker({ children, className }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>
      {open && <GithubModal onClose={() => setOpen(false)} />}
    </>
  );
}
