import { JOURNEY } from "@/lib/data";

export default function Journey() {
  return (
    <section className="alt" id="approach">
      <div className="wrap">
        <h2>Our Learning Journey</h2>
        <br />
        <div className="tl">
          {JOURNEY.map((t) => <div className="step" key={t}><h3>{t}</h3></div>)}
        </div>
      </div>
    </section>
  );
}
