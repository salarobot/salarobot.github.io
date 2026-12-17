import { useState } from "react";
import { X } from "lucide-react";
import { useGithubProfiles } from "../hooks/useGithubProfiles";
import { profile } from "../data/profile";
import Modal from "./Modal";
import CrownIcon from "./CrownIcon";
import { formatDate } from "../utils/format";

// The main account wears the crown.
const CROWNED = "salarobot";

function GithubModal({ onClose }) {
  const { accounts, loading, error } = useGithubProfiles(profile.githubAccounts);

  return (
    <Modal onClose={onClose}>
      <div className="modal-head">
        <div className="modal-title">Choose a GitHub account</div>
        <button className="icon-btn" onClick={onClose} aria-label="Close">
          <X size={17} strokeWidth={1.6} />
        </button>
      </div>

      {loading && <div className="loading-row"><span className="spinner" /> Fetching accounts…</div>}
      {error && <div className="error-note">Couldn't reach the GitHub API ({error}).</div>}

      {!loading && !error && (
        <div className="gh-account-list">
          {accounts.map((a) => (
            <a key={a.username} className={`gh-account-card${a.username === CROWNED ? " is-crowned" : ""}`} href={a.url} target="_blank" rel="noreferrer">
              <span className="gh-avatar-wrap">
                <img className="gh-avatar" src={a.avatar} alt={a.username} />
                {a.username === CROWNED && <CrownIcon className="gh-crown" />}
              </span>
              <div className="gh-account-meta">
                <div className="gh-username">@{a.username}</div>
                <div className="gh-stat">{a.publicRepos} public projects</div>
                <div className="gh-stat">Last update {formatDate(a.lastProjectDate) || "—"}</div>
              </div>
            </a>
          ))}
        </div>
      )}
    </Modal>
  );
}

export default function GithubPicker({ children, className, ...rest }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)} {...rest}>
        {children}
      </button>
      {open && <GithubModal onClose={() => setOpen(false)} />}
    </>
  );
}
