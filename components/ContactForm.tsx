"use client";
import { useEffect, useState } from "react";
import { COURSES, PHONE, PHONE_INTL, WEB3FORMS_KEY } from "@/lib/data";
import { Icon } from "@/lib/icons";

type Fields = { n: string; p: string; m: string; c: string; q: string; g: string };
const EMPTY: Fields = { n: "", p: "", m: "", c: "", q: "", g: "" };

const RULES: Record<string, (v: string) => true | string> = {
  n: (v) => v.trim().length >= 2 || "Enter the student name.",
  p: (v) => /^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "")) || "Enter a 10-digit mobile number.",
  m: (v) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) || "Enter a valid email address.",
  c: (v) => !!v || "Choose a course.",
};

export default function ContactForm() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [err, setErr] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");
  const [bot, setBot] = useState(false);

  useEffect(() => {
    const h = (e: Event) => setF((x) => ({ ...x, c: (e as CustomEvent<string>).detail }));
    window.addEventListener("lotus:course", h);
    return () => window.removeEventListener("lotus:course", h);
  }, []);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((x) => ({ ...x, [k]: e.target.value }));

  const validate = () => {
    const out: Record<string, string> = {};
    for (const k in RULES) {
      const r = RULES[k](f[k as keyof Fields]);
      if (r !== true) out[k] = r;
    }
    setErr(out);
    return Object.keys(out).length === 0;
  };

  const whatsapp = () => {
    const t = `Hello Lotus Academy, I would like to enquire about ${f.c || "your courses"}. Name: ${f.n || "-"}. ${f.g}`;
    window.open(`https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(t)}`, "_blank", "noopener");
  };

  return (
    <form
      className="card"
      noValidate
      aria-label="Admission enquiry form"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!validate()) return;
        if (!WEB3FORMS_KEY) {
          setStatus("error");
          setMsg(`The enquiry form is not connected to email yet. Please call ${PHONE} or use WhatsApp Enquiry.`);
          return;
        }
        setStatus("sending");
        try {
          const r = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              access_key: WEB3FORMS_KEY,
              subject: "New admission enquiry – Lotus Academy website",
              from_name: "Lotus Academy Website",
              name: f.n.trim(),
              phone: f.p.trim(),
              email: f.m.trim(),
              course: f.c,
              qualification: f.q.trim(),
              message: f.g.trim(),
              botcheck: bot,
            }),
          });
          const j = await r.json();
          if (!(r.ok && j.success)) throw new Error(j.message || "failed");
          setF(EMPTY);
          setErr({});
          setStatus("ok");
          setMsg("Thank you! Your enquiry has been sent. We will contact you soon.");
        } catch {
          setStatus("error");
          setMsg(`Sorry, your enquiry could not be sent. Please call ${PHONE} or use WhatsApp Enquiry.`);
        }
      }}
      onReset={() => { setF(EMPTY); setErr({}); setStatus("idle"); }}
    >
      <div><label htmlFor="n">Student Name</label><input id="n" autoComplete="name" value={f.n} onChange={set("n")} /><span className="err">{err.n}</span></div>
      <div><label htmlFor="p">Mobile Number</label><input id="p" type="tel" inputMode="numeric" autoComplete="tel" value={f.p} onChange={set("p")} /><span className="err">{err.p}</span></div>
      <div><label htmlFor="m">Email Address</label><input id="m" type="email" autoComplete="email" value={f.m} onChange={set("m")} /><span className="err">{err.m}</span></div>
      <div>
        <label htmlFor="c">Course Interested In</label>
        <select id="c" value={f.c} onChange={set("c")}>
          <option value="">Select a course</option>
          {COURSES.map((c) => <option key={c.title} value={c.title}>{c.title}</option>)}
        </select>
        <span className="err">{err.c}</span>
      </div>
      <div><label htmlFor="q">Current Qualification</label><input id="q" value={f.q} onChange={set("q")} /></div>
      <div><label htmlFor="g">Message</label><textarea id="g" rows={3} value={f.g} onChange={set("g")} /></div>
      <div className="row" style={{ margin: 0 }}>
        <button className="btn p" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Submit Enquiry"}</button>
        <button className="btn s" type="reset">Clear Form</button>
        <button className="btn g" type="button" onClick={whatsapp}><Icon name="chat" size={18} />WhatsApp Enquiry</button>
      </div>
      <input type="checkbox" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" checked={bot} onChange={(e) => setBot(e.target.checked)} />
      <div className={`ok${status === "error" ? " bad" : ""}`} role="status" style={{ display: status === "ok" || status === "error" ? "block" : "none" }}>{msg}</div>
      <p className="note">Your details are emailed to the academy, which will contact you on the phone number or email you provide.</p>
    </form>
  );
}
