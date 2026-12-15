import { useEffect, useRef, useState } from "react";
import {
  Mail, Linkedin, Github, Youtube, MapPin, Clock, Copy, Check,
  ArrowUpRight, Send, GraduationCap, Users, BrainCircuit, Bot, Boxes, Briefcase,
} from "lucide-react";
import GithubPicker from "../components/GithubPicker";
import DiscordIcon from "../components/DiscordIcon";
import { profile, socials } from "../data/profile";

const topics = [
  { key: "PhD Opportunities", icon: GraduationCap, desc: "Positions, labs, and supervision in RL, humanoids, and embodied AI." },
  { key: "Research Collaboration", icon: Users, desc: "Joint projects, papers, benchmarks, and shared experiments." },
  { key: "Reinforcement Learning", icon: BrainCircuit, desc: "Reward design, PPO/SAC, curriculum learning, policy evaluation." },
  { key: "Humanoid Robotics", icon: Bot, desc: "Locomotion, push recovery, and bimanual manipulation." },
  { key: "Sim-to-Real Transfer", icon: Boxes, desc: "Domain randomization, robustness, and moving policies to hardware." },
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

function useTaipeiTime() {
  const fmt = () =>
    new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Taipei" }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function CopyEmail({ className }) {
  const [copied, copy] = useCopy(profile.email);
  return (
    <button type="button" className={className} onClick={copy}>
      {copied ? <Check size={15} strokeWidth={1.9} /> : <Copy size={15} strokeWidth={1.8} />}
      {copied ? "Copied!" : "Copy email"}
    </button>
  );
}

function ChannelBody({ icon: Icon, label, value, hint, hintIcon: HintIcon }) {
  return (
    <>
      <span className="ct-ch-ic"><Icon size={18} strokeWidth={1.6} /></span>
      <span className="ct-ch-text">
        <span className="ct-ch-label">{label}</span>
        <span className="ct-ch-value">{value}</span>
      </span>
      <span className="ct-ch-hint"><span className="ct-ch-hint-text">{hint}</span><HintIcon size={14} strokeWidth={1.8} /></span>
    </>
  );
}

function DiscordChannel() {
  const d = social("discord");
  const [copied, copy] = useCopy(d.value);
  return (
    <button type="button" className="ct-channel" onClick={copy} title="Click to copy Discord username">
      <ChannelBody
        icon={DiscordIcon}
        label="Discord"
        value={d.value}
        hint={copied ? "Copied" : "Copy"}
        hintIcon={copied ? Check : Copy}
      />
    </button>
  );
}

export default function Contact() {
  const time = useTaipeiTime();
  const formRef = useRef(null);
  const [topic, setTopic] = useState(topics[0].key);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const pickTopic = (key) => {
    setTopic(key);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const subject = `[${topic}]${name.trim() ? ` ${name.trim()}` : ""}`;
  const body = `${message.trim()}${name.trim() ? `\n\n— ${name.trim()}` : ""}`;
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const linkedin = social("linkedin");
  const youtube = social("youtube");

  return (
    <div className="ct-page">
      {/* ---------------- Hero ---------------- */}
      <section className="ct-hero">
        <div className="container ct-hero-inner">
          <div className="ct-hero-copy">
            <div className="ct-open"><span className="ct-open-dot" />Open to PhD opportunities &amp; collaboration</div>
            <h1>
              Let's talk <em>robots</em>, learning &amp; research.
            </h1>
            <p>
              Whether it's a PhD position, a collaboration, or a question about reinforcement learning for humanoids —
              send a message and I'll get back to you.
            </p>
            <div className="ct-hero-actions">
              <a className="ct-btn ct-btn-solid" href={`mailto:${profile.email}`}>
                <Mail size={16} strokeWidth={1.8} /> {profile.email}
              </a>
              <CopyEmail className="ct-btn ct-btn-line" />
            </div>
          </div>

          <aside className="ct-id-card" aria-label="Profile">
            <img src={profile.photo} alt={profile.name} />
            <div className="ct-id-body">
              <div className="ct-id-name">{profile.name}</div>
              <div className="ct-id-role"><Briefcase size={13} strokeWidth={1.7} /> {profile.status.title}</div>
              <div className="ct-id-org">{profile.status.org}</div>
              <div className="ct-id-meta">
                <span><MapPin size={13} strokeWidth={1.7} /> {profile.location}</span>
                <span><Clock size={13} strokeWidth={1.7} /> {time} local</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ---------------- Topics ---------------- */}
      <section className="ct-topics">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker"><span className="dash" />Start a conversation</div>
              <h2 className="section-title">What would you like to talk about?</h2>
            </div>
          </div>
          <div className="ct-topic-grid">
            {topics.map((t) => (
              <button
                type="button"
                key={t.key}
                className={`ct-topic ${topic === t.key ? "active" : ""}`}
                onClick={() => pickTopic(t.key)}
                aria-pressed={topic === t.key}
              >
                <span className="ct-topic-ic"><t.icon size={18} strokeWidth={1.6} /></span>
                <span className="ct-topic-title">{t.key}</span>
                <span className="ct-topic-desc">{t.desc}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Form + channels ---------------- */}
      <section className="ct-main">
        <div className="container ct-main-grid">
          <div className="ct-form-card" ref={formRef}>
            <div className="ct-card-kicker">Send a message</div>
            <h3>Write to me directly</h3>
            <p className="ct-muted">
              This opens your email app with everything filled in — no accounts, no forms sent to third parties.
            </p>

            <label className="ct-field">
              <span>Your name</span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" autoComplete="name" />
            </label>

            <div className="ct-field">
              <span>Topic</span>
              <div className="ct-chips">
                {topics.map((t) => (
                  <button
                    type="button"
                    key={t.key}
                    className={`ct-chip ${topic === t.key ? "active" : ""}`}
                    onClick={() => setTopic(t.key)}
                  >
                    {t.key}
                  </button>
                ))}
              </div>
            </div>

            <label className="ct-field">
              <span>Message</span>
              <textarea
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hi Salar, I'd like to talk about…"
              />
            </label>

            <div className="ct-form-actions">
              <a className="ct-btn ct-btn-solid ct-btn-navy" href={mailto}>
                <Send size={15} strokeWidth={1.8} /> Open in email app
              </a>
              <CopyEmail className="ct-btn ct-btn-line ct-btn-line-dark" />
            </div>
          </div>

          <div className="ct-channels">
            <div className="ct-card-kicker">Or find me here</div>
            <a className="ct-channel" href={`mailto:${profile.email}`}>
              <ChannelBody icon={Mail} label="Email" value={profile.email} hint="Write" hintIcon={ArrowUpRight} />
            </a>
            <a className="ct-channel" href={linkedin.href} target="_blank" rel="noreferrer">
              <ChannelBody icon={Linkedin} label="LinkedIn" value={linkedin.value} hint="Connect" hintIcon={ArrowUpRight} />
            </a>
            <GithubPicker className="ct-channel">
              <ChannelBody icon={Github} label="GitHub" value={profile.githubAccounts.map((u) => `@${u}`).join(" · ")} hint="Choose" hintIcon={ArrowUpRight} />
            </GithubPicker>
            <a className="ct-channel" href={youtube.href} target="_blank" rel="noreferrer">
              <ChannelBody icon={Youtube} label="YouTube" value={youtube.value} hint="Watch" hintIcon={ArrowUpRight} />
            </a>
            <DiscordChannel />
          </div>
        </div>
      </section>
    </div>
  );
}
