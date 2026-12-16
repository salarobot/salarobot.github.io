import { useEffect, useRef } from "react";

// Soft accent glow that trails the cursor, plus a fine film grain.
export default function Ambient() {
  const glow = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return undefined;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!glow.current) return;
        glow.current.style.setProperty("--mx", `${e.clientX}px`);
        glow.current.style.setProperty("--my", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <>
      <div className="glow" ref={glow} aria-hidden="true"><i /></div>
      <div className="grain" aria-hidden="true" />
    </>
  );
}
