import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import useReveal from "./hooks/useReveal";
import Ambient from "./components/Ambient";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Research from "./pages/Research";
import Projects from "./pages/Projects";
import Publications from "./pages/Publications";
import Contact from "./pages/Contact";
import Videos from "./pages/Videos";
import Resume from "./pages/Resume";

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
  return (
    <>
      <Ambient />
      <ScrollToTop />
      <NavBar />
      <main key={pathname} className="page">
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
      </Routes>
      </main>
      <Footer />
    </>
  );
}
