"use client";
import { useEffect, useState } from "react";

/** Scroll-reveal for .rv elements and the back-to-top button. */
export default function ScrollEffects() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((x) => {
        if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); }
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <button id="top" aria-label="Back to top" style={{ display: showTop ? "block" : "none" }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
  );
}
