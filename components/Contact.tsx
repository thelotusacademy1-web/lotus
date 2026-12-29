import { ADDRESS, PHONE } from "@/lib/data";
import { Icon } from "@/lib/icons";
import ContactForm from "./ContactForm";

const MAPS = "https://www.google.com/maps/search/?api=1&query=3C+Mahavir+Colony+Ashok+Nagar+Main+Road+Udaipur+Rajasthan";

export default function Contact() {
  return (
    <section className="alt" id="contact">
      <div className="wrap two" style={{ alignItems: "start" }}>
        <div>
          <h2>Contact &amp; Admission Enquiry</h2>
          <p className="ci"><span className="ico"><Icon name="phone" size={20} /></span><span><strong>Phone:</strong> <a href={`tel:+91${PHONE}`}>{PHONE}</a></span></p>
          <p className="ci"><span className="ico"><Icon name="pin" size={20} /></span><span><strong>Address:</strong><br />{ADDRESS}</span></p>
          <p className="ci"><span className="ico"><Icon name="clock" size={20} /></span><span><strong>Business hours:</strong> To be confirmed.</span></p>
          <div className="row">
            <a className="btn s" href={`tel:+91${PHONE}`}><Icon name="phone" size={18} />Call Now</a>
            <a className="btn s" target="_blank" rel="noopener noreferrer" href={MAPS}><Icon name="pin" size={18} />View on Google Maps</a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
