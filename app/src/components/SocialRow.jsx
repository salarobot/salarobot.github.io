import { Link } from "react-router-dom";
import { Github, Linkedin, Youtube, Mail, GraduationCap, IdCard, FlaskRound } from "lucide-react";
import DiscordIcon from "./DiscordIcon";
import GithubPicker from "./GithubPicker";
import { profile, socials } from "../data/profile";

// One inline row of circular icon buttons — used in the hero and the footer.
export default function SocialRow({ className = "" }) {
  const href = (key) => socials.find((s) => s.key === key)?.href;
  return (
    <div className={`social-row ${className}`}>
      <GithubPicker className="dot" aria-label="GitHub"><Github size={17} strokeWidth={1.5} /></GithubPicker>
      <a className="dot" href={href("linkedin")} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} strokeWidth={1.5} /></a>
      <a className="dot" href={href("youtube")} target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={17} strokeWidth={1.5} /></a>
      {profile.scholar && <a className="dot" href={profile.scholar} target="_blank" rel="noreferrer" aria-label="Google Scholar"><GraduationCap size={17} strokeWidth={1.5} /></a>}
      {profile.orcid && <a className="dot" href={profile.orcid} target="_blank" rel="noreferrer" aria-label="ORCID"><IdCard size={17} strokeWidth={1.5} /></a>}
      {profile.researchgate && <a className="dot" href={profile.researchgate} target="_blank" rel="noreferrer" aria-label="ResearchGate"><FlaskRound size={17} strokeWidth={1.5} /></a>}
      <Link className="dot" to="/contact" aria-label="Discord"><DiscordIcon size={17} /></Link>
      <a className="dot" href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17} strokeWidth={1.5} /></a>
    </div>
  );
}
