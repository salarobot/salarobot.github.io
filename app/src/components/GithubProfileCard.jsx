import { Github, FolderGit2, Users } from "lucide-react";

export default function GithubProfileCard({ account, loading }) {
  if (loading || !account) {
    return (
      <div className="card gh-profile-card">
        <div className="loading-row" style={{ padding: 0 }}>
          <span className="spinner" /> Loading GitHub profile…
        </div>
      </div>
    );
  }

  return (
    <div className="card gh-profile-card">
      <div className="gh-profile-head">
        <img className="gh-profile-avatar" src={account.avatar} alt={account.username} />
        <div>
          <div className="gh-profile-name">{account.name || account.username}</div>
          <div className="gh-profile-username"><Github size={12} strokeWidth={1.8} /> @{account.username}</div>
        </div>
      </div>
      {account.bio && <p className="gh-profile-bio">{account.bio}</p>}
      <div className="gh-profile-stats">
        <span><FolderGit2 size={13} strokeWidth={1.6} /> {account.publicRepos} repos</span>
        <span><Users size={13} strokeWidth={1.6} /> {account.followers} followers</span>
      </div>
      <a className="btn btn-ghost" href={account.url} target="_blank" rel="noreferrer" style={{ marginTop: 16, width: "100%", justifyContent: "center" }}>
        <Github size={15} strokeWidth={1.7} /> View Profile
      </a>
    </div>
  );
}
