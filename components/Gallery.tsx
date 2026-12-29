"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { GALLERY } from "@/lib/data";

export default function Gallery() {
  const [sel, setSel] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSel(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const cur = sel === null ? null : GALLERY[sel];

  return (
    <section id="gallery">
      <div className="wrap">
        <h2>Student Experience &amp; Gallery</h2>
        <p className="lead">Moments from our sessions, workshops and classes.</p>
        <div className="gal">
          {GALLERY.map((g, i) => (
            <button key={g.src} onClick={() => setSel(i)} aria-label={`View photo: ${g.caption}`}>
              <Image src={g.src} alt={g.alt} fill sizes="(max-width: 1000px) 50vw, 25vw" style={{ objectFit: "cover", objectPosition: g.pos }} />
              <span className="cap">{g.caption}</span>
            </button>
          ))}
        </div>
      </div>
      <div className={`lb${cur ? " on" : ""}`} role="dialog" aria-modal="true" aria-label="Image preview" onClick={(e) => e.target === e.currentTarget && setSel(null)}>
        <button className="x" aria-label="Close preview" onClick={() => setSel(null)}>×</button>
        {cur && (
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cur.src} alt={cur.alt} />
            <figcaption>{cur.caption}</figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
