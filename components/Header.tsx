"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header>
      <div className="wrap">
        <nav aria-label="Main">
          <a className="logo" href="#home" aria-label="Lotus Academy home">
            <Image src="/logo.png" alt="" width={220} height={183} style={{ height: 46, width: "auto" }} priority />
            <span>
              LOTUS ACADEMY<small>A Place to Earn Your Wings</small>
            </span>
          </a>
          <ul className={`links${open ? " open" : ""}`} id="links" onClick={(e) => (e.target as HTMLElement).tagName === "A" && setOpen(false)}>
            {NAV.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className={active === id ? "act" : undefined}>{label}</a>
              </li>
            ))}
          </ul>
          <a className="btn p nav-cta" href="#contact">Admission Enquiry</a>
          <button className="burger" aria-label="Open menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen((o) => !o)}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </nav>
      </div>
    </header>
  );
}
