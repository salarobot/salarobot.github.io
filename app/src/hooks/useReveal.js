import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// Elements that fade/slide in as they scroll into view.
const SELECTOR = [
  ".intro-grid > div > *",
  ".portrait",
  ".page-copy > *",
  ".page-media",
  ".sec-head",
  ".card",
  ".entry",
  ".robot",
  ".proj",
  ".person",
  ".closing-card",
  ".fact",
  ".news-item",
  ".video",
  ".pb-entry",
  ".toolbar",
  ".search",
  ".tabs",
  ".filters",
  ".form .field",
  ".form-actions",
  ".channel",
  ".resume-frame",
].join(",");

export default function useReveal() {
  const { pathname } = useLocation();

  // Layout effect: classes are added before the first paint, so content never flashes.
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" },
    );
    const seen = new WeakSet();

    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        const group = [...el.parentElement.children].filter((c) => c.matches(SELECTOR));
        el.style.setProperty("--d", `${Math.min(group.indexOf(el), 5) * 0.08}s`);
        el.classList.add("reveal");
        io.observe(el);
      });
    };

    scan();
    const mo = new MutationObserver(scan); // content that mounts later (GitHub repos)
    mo.observe(document.getElementById("root"), { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);
}
