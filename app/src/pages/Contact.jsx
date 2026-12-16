import { useEffect, useRef, useState } from "react";
import { Mail, Send, Share2, Github, Linkedin, Youtube, Copy, Check } from "lucide-react";
import PageHead from "../components/PageHead";
import GithubPicker from "../components/GithubPicker";
import DiscordIcon from "../components/DiscordIcon";
import { profile, socials } from "../data/profile";

const topics = [
  "PhD Opportunities",
  "Research Collaboration",
  "Reinforcement Learning",
  "Humanoid Robotics",
  "Sim-to-Real Transfer",
];

const social = (key) => socials.find((s) => s.key === key);

function useCopy(text) {
  const [copied, setCopied] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard unavailable; no-op
    }
  };
  return [copied, copy];
}

function CopyEmail({ className }) {
  const [copied, copy] = useCopy(profile.email);
  return (
    <button type="button" className={className} onClick={copy}>
      {copied ? <Check size={14} strokeWidth={1.5} /> : <Copy size={14} strokeWidth={1.5} />}{copied ? "Copied" : "Copy email"}
    </button>
  );
}

function Channel({ icon: Icon, label, value, hint, href, onClick, children }) {
  const body = (
    <>
      <span className="channel-label"><Icon size={16} strokeWidth={1.5} />{label}</span>
      <span className="channel-value">{value}</span>
      <span className="channel-hint">{hint}</span>
    </>
  );
  if (href) {
    return (
      <a className="channel" href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
        {body}
      </a>
    );
  }
  if (children) return children(body);
  return <button type="button" className="channel" onClick={onClick}>{body}</button>;
}

function DiscordChannel() {
  const d = social("discord");
  const [copied, copy] = useCopy(d.value);
  return <Channel icon={DiscordIcon} label="Discord" value={d.value} hint={copied ? "Copied" : "Copy"} onClick={copy} />;
}

export default function Contact() {
  const [topic, setTopic] = useState(topics[0]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const subject = `[${topic}]${name.trim() ? ` ${name.trim()}` : ""}`;
  const body = `${message.trim()}${name.trim() ? `\n\n— ${name.trim()}` : ""}`;
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const linkedin = social("linkedin");
  const youtube = social("youtube");

  return (
    <div>
      <PageHead
        icon={Mail}
        eyebrow="Contact"
        title="Get in touch"
        subtitle="Open to PhD opportunities and research collaboration in reinforcement learning, humanoids, and embodied AI."
      >
        <div className="contact-mail">
          <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="head-actions">
            <CopyEmail className="text-link" />
          </div>
          <p className="contact-place">{profile.status.org} · {profile.location}</p>
        </div>
      </PageHead>

      <section className="sec" style={{ paddingTop: 8 }}>
        <div className="container narrow">
          <div className="sec-head">
            <div>
              <div className="eyebrow"><Send size={13} strokeWidth={1.5} />Write to me</div>
              <h2>Send a message</h2>
            </div>
          </div>

          <div className="form">
            <label className="field">
              <span>Your name</span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" autoComplete="name" />
            </label>
            <label className="field">
              <span>Topic</span>
              <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                {topics.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </label>
            <label className="field">
              <span>Message</span>
              <textarea rows={6} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Hi Salar, I'd like to talk about…" />
            </label>
            <div className="form-actions">
              <a className="btn" href={mailto}><Send size={15} strokeWidth={1.5} />Open in email app</a>
            </div>
            <p className="form-note">This opens your email app with everything filled in. Nothing is sent to a third party.</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container narrow">
          <div className="sec-head">
            <div>
              <div className="eyebrow"><Share2 size={13} strokeWidth={1.5} />Elsewhere</div>
              <h2>Other channels</h2>
            </div>
          </div>
          <div>
            <Channel icon={Linkedin} label="LinkedIn" value={linkedin.value} hint="Connect" href={linkedin.href} />
            <Channel icon={Github} label="GitHub" value={profile.githubAccounts.map((u) => `@${u}`).join(" · ")} hint="Choose">
              {(body) => <GithubPicker className="channel">{body}</GithubPicker>}
            </Channel>
            <Channel icon={Youtube} label="YouTube" value={youtube.value} hint="Watch" href={youtube.href} />
            <DiscordChannel />
          </div>
        </div>
      </section>
    </div>
  );
}
