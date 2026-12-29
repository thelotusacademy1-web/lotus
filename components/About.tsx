import Image from "next/image";

export default function About() {
  return (
    <section id="about">
      <div className="wrap two">
        <Image className="about-img rv" src="/classroom.jpg" alt="Students studying in a Lotus Academy classroom" width={1200} height={799} />
        <div className="rv">
          <h2>More Than Education, A Foundation For Success.</h2>
          <p>We are dedicated to providing high-quality educational services to students of all ages and backgrounds.</p>
          <p>We believe in a personalized approach to learning, focusing on academic excellence, practical knowledge, confidence building and professional development.</p>
          <div className="grid">
            <div className="card"><h3>Our Mission</h3><p>To create an environment where students can discover their potential and build a successful future.</p></div>
            <div className="card"><h3>Our Vision</h3><p>To empower students with the knowledge and skills to achieve their goals.</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
