import { WHY } from "@/lib/data";
import { Icon } from "@/lib/icons";

export default function Why() {
  return (
    <section id="why">
      <div className="wrap">
        <h2>Why Choose Lotus Academy?</h2>
        <p className="lead">An approach built around the student, not the syllabus alone.</p>
        <div className="grid">
          {WHY.map(([t, icon]) => (
            <div className="card rv" key={t}>
              <div className="ico"><Icon name={icon} /></div>
              <h3>{t}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
