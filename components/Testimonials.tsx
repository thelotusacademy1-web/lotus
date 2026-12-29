"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { TESTIMONIALS } from "@/lib/data";

type Review = (typeof TESTIMONIALS)[number];

function ReviewCard({ t, onMore }: { t: Review; onMore: () => void }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [clamped, setClamped] = useState(false);
  useEffect(() => {
    const check = () => {
      const el = ref.current;
      if (el) setClamped(el.scrollHeight > el.clientHeight + 1);
    };
    check();
    window.addEventListener("resize", check);
    document.fonts?.ready.then(check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return (
    <div className="card">
      <p ref={ref}>{t.text}</p>
      <button className={`more${clamped ? " on" : ""}`} tabIndex={clamped ? 0 : -1} aria-hidden={!clamped} onClick={onMore}>Read more</button>
      <div className="who">
        <div className="av">{t.name[0]}</div>
        <div><strong>{t.name}</strong><br /><small>{t.role}</small></div>
      </div>
    </div>
  );
}

const GAP = 22;

export default function Testimonials() {
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const pageRef = useRef(0);
  const pagesRef = useRef(1);
  const paused = useRef(false);
  const [open, setOpen] = useState<Review | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".card");
    if (!card) return;
    const perView = Math.max(1, Math.round((el.clientWidth + GAP) / (card.offsetWidth + GAP)));
    const total = Math.ceil(TESTIMONIALS.length / perView);
    const maxScroll = el.scrollWidth - el.clientWidth;
    const current = el.scrollLeft >= maxScroll - 4 ? total - 1 : Math.min(total - 1, Math.round(el.scrollLeft / (el.clientWidth + GAP)));
    pagesRef.current = total;
    pageRef.current = current;
    setPages(total);
    setPage(current);
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const go = useCallback((p: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: Math.max(0, p) * (el.clientWidth + GAP), behavior: "smooth" });
  }, []);

  // Auto-play: every 5s, loops back to the start, pauses on hover / focus / touch.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (paused.current || document.hidden) return;
      go(pageRef.current >= pagesRef.current - 1 ? 0 : pageRef.current + 1);
    }, 5000);
    return () => clearInterval(id);
  }, [go]);

  const pause = () => { paused.current = true; };
  const resume = () => { paused.current = false; };

  return (
    <section className="alt" id="testimonials">
      <div className="wrap" onMouseEnter={pause} onMouseLeave={resume} onFocus={pause} onBlur={resume} onTouchStart={pause} onTouchEnd={() => setTimeout(resume, 4000)}>
        <h2>What Students Say</h2>
        <p className="lead">Real words from students learning with Lotus Academy.</p>
        <div id="tg" ref={track} onScroll={measure} tabIndex={0} aria-label="Student testimonials">
          {TESTIMONIALS.map((t) => (
            <ReviewCard key={t.name} t={t} onMore={() => setOpen(t)} />
          ))}
        </div>
        <div className="tnav">
          <button className="arr" aria-label="Previous reviews" disabled={page === 0} onClick={() => go(page - 1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <div className="tdots">
            {Array.from({ length: pages }, (_, i) => (
              <button key={i} className={i === page ? "on" : undefined} aria-label={`Go to reviews page ${i + 1}`} onClick={() => go(i)} />
            ))}
          </div>
          <button className="arr" aria-label="Next reviews" disabled={page >= pages - 1} onClick={() => go(page + 1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="tm on" role="dialog" aria-modal="true" aria-label="Full review" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
          <div className="tmb">
            <button className="x" aria-label="Close review" onClick={() => setOpen(null)}>×</button>
            <p>{open.text}</p>
            <div className="who">
              <div className="av">{open.name[0]}</div>
              <div><strong>{open.name}</strong><br /><small>{open.role}</small></div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
