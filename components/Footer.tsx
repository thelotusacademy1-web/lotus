import { PHONE } from "@/lib/data";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div><h3>LOTUS ACADEMY</h3><p>A Place to Earn Your Wings.</p></div>
          <div>
            <h3>Quick Links</h3>
            <a href="#about">About Us</a><a href="#why">Why Choose Us</a><a href="#director">Our Director</a><a href="#gallery">Gallery</a><a href="#faq">FAQ</a>
          </div>
          <div>
            <h3>Courses</h3>
            <a href="#courses">ACCA</a><a href="#courses">11th &amp; 12th Commerce</a><a href="#courses">Finance Courses</a><a href="#courses">Personality Development</a><a href="#courses">Skill Development</a>
          </div>
          <div>
            <h3>Contact</h3>
            <a href={`tel:+91${PHONE}`}>{PHONE}</a>
            <p>3C Mahavir Colony, near Fab India showroom, Ashok Nagar Main Road, Udaipur, Rajasthan.</p>
          </div>
        </div>
        <div className="copy">© 2026 Lotus Academy. All rights reserved.</div>
      </div>
    </footer>
  );
}
