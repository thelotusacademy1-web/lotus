import Image from "next/image";

export default function Director() {
  return (
    <section className="dir" id="director">
      <div className="wrap two">
        <figure className="ceo">
          <Image src="/ceo.jpg" alt="Kumud Dangi, Founder and CEO of Lotus Academy" width={716} height={853} />
          <figcaption><strong>Kumud Dangi</strong>Founder &amp; CEO</figcaption>
        </figure>
        <div className="rv">
          <h2>Director&apos;s Vision</h2>
          <h3 style={{ marginBottom: 4 }}>Kumud Dangi</h3>
          <p style={{ marginBottom: 10 }}>Founder &amp; CEO</p>
          <div className="quals"><span>B.Com</span><span>M.Com</span><span>ACCA</span></div>
          <p>Our vision is to empower students with the knowledge and skills necessary to achieve their goals and succeed in their chosen fields.</p>
          <p>We aim to be a leading provider of high-quality educational services that inspire and motivate students to reach their full potential.</p>
          <p>Our ultimate goal is to create a world where every student has the opportunity to access quality education and build a bright future for themselves.</p>
        </div>
      </div>
    </section>
  );
}
