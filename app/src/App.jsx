import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import useReveal from "./hooks/useReveal";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Research from "./pages/Research";
import Projects from "./pages/Projects";
import Publications from "./pages/Publications";
import Contact from "./pages/Contact";
import Videos from "./pages/Videos";
import Resume from "./pages/Resume";
import NotFound from "./pages/NotFound";
import BackToTop from "./components/BackToTop";

const SITE = "Salar Mokhtari Laleh";
const titles = {
  "/": `${SITE} — Robotics & Reinforcement Learning`,
  "/research": `Research — ${SITE}`,
  "/projects": `Projects — ${SITE}`,
  "/publications": `Publications — ${SITE}`,
  "/resume": `CV — ${SITE}`,
  "/videos": `Videos — ${SITE}`,
  "/contact": `Contact — ${SITE}`,
};
const descriptions = {
  "/": "M.Sc. researcher in reinforcement learning, humanoid robotics and embodied AI at National Taiwan Normal University.",
  "/research": "Research interests, selected projects and robot platforms: RL for humanoid and mobile robots, sim-to-real transfer and manipulation.",
  "/projects": "Open-source robotics and machine-learning repositories, listed live from GitHub.",
  "/publications": "Peer-reviewed papers, conference talks and academic service by Salar Mokhtari Laleh, with BibTeX citations.",
  "/resume": "Curriculum vitae of Salar Mokhtari Laleh — view online or download the PDF.",
  "/videos": "Research demonstrations and recordings: humanoid locomotion, mobile-robot navigation and Isaac Gym simulations.",
  "/contact": "Get in touch about PhD opportunities and research collaboration in reinforcement learning and humanoid robotics.",
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  useReveal();
  useEffect(() => {
    const key = pathname.replace(/\/+$/, "") || "/";
    document.title = titles[key] || `Page not found — ${SITE}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && descriptions[key]) meta.setAttribute("content", descriptions[key]);
  }, [pathname]);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollToTop />
      <NavBar />
      <main id="main" tabIndex={-1} key={pathname} className="page">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/research" element={<Research />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/publications" element={<Publications />} />
        <Route path="/about" element={<Navigate to="/" replace />} />
        <Route path="/cv" element={<Navigate to="/" replace />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
