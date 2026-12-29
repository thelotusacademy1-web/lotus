import { COURSES } from "@/lib/data";
import Image from "next/image";
import CourseButton from "./CourseButton";

export default function Courses() {
  return (
    <section className="alt" id="courses">
      <div className="wrap">
        <h2>Our Courses</h2>
        <p className="lead">From professional accounting qualifications to the skills that set you apart.</p>
        <div className="grid">
          {COURSES.map((c) => (
            <article className="card course rv" key={c.title}>
              <div className="thumb pic">
                <Image src={c.img.src} alt={c.img.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 20vw" style={{ objectFit: "cover", objectPosition: c.img.pos }} />
              </div>
              <div className="b">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                {c.list.length > 0 && <ul>{c.list.map((x) => <li key={x}>{x}</li>)}</ul>}
                <CourseButton course={c.title} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
