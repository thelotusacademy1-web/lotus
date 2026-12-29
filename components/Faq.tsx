import { FAQS } from "@/lib/data";

export default function Faq() {
  return (
    <section id="faq">
      <div className="wrap">
        <h2 style={{ textAlign: "center" }}>Frequently Asked Questions</h2>
        <br />
        <div className="faq">
          {FAQS.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <div className="ans"><p>{a}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
