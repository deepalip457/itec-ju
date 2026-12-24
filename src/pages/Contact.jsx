import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
const WHATSAPP_NUMBER = "+919116091147"; // Replace with ITEC's WhatsApp number, country code included.
export default function Contact() {
  const [params] = useSearchParams();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    course: params.get("course") || "",
    message: "",
  });
  useEffect(() => {
    if (params.get("course"))
      setForm((f) => ({ ...f, course: params.get("course") }));
  }, [params]);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const text = `Hello ITEC!%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0AEmail: ${encodeURIComponent(form.email)}%0ACourse: ${encodeURIComponent(form.course)}%0AMessage: ${encodeURIComponent(form.message)}`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
  };
  return (
    <>
      <section className="page-hero contact-hero">
        <div className="container">
          <span className="section-kicker">CONTACT / 04</span>
          <h1>
            Big plans start
            <br />
            with a <span className="gradient-text">hello.</span>
          </h1>
          <p>
            Tell us what you'd like to learn. We'll help you explore a suitable
            next step.
          </p>
        </div>
      </section>
      <section className="section contact-section">
        <div className="container contact-grid">
          <div className="contact-info">
            <span className="section-kicker">LET'S CONNECT</span>
            <h2>
              We'd love to
              <br />
              <span className="gradient-text">hear from you.</span>
            </h2>
            <p className="body-copy">
              Have a question about courses, learning options or getting
              started? Send us a message.
            </p>
            <div className="contact-method">
              <span>
                <Phone />
              </span>
              <div>
                <small>PHONE</small>
                <strong>+91 91160 91147</strong>
              </div>
            </div>
            <div className="contact-method">
              <span>
                <Mail />
              </span>
              <div>
                <small>EMAIL</small>
                <strong>iteceducationjodhpur@gmail.com</strong>
              </div>
            </div>
            <div className="contact-method">
              <span>
                <MapPin />
              </span>
              <div>
                <small>LOCATION</small>
                <strong>D-179, Shankar Nagar, Pipli Chauraha, Pal Road,Jodhpur, 342001, Rajasthan, India</strong>
              </div>
            </div>
            <a
              className="whatsapp-link"
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} /> Chat on WhatsApp{" "}
              <ArrowUpRight size={16} />
            </a>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <div className="form-heading">
              <h3>Send an enquiry</h3>
              <span>WE'RE LISTENING ✳</span>
            </div>
            {sent && (
              <div className="success-note">
                <CheckCircle2 size={17} /> Your WhatsApp message window has been
                opened. Please send the message there.
              </div>
            )}
            <div className="form-row">
              <label>
                Your name
                <input
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="Enter your name"
                  required
                />
              </label>
              <label>
                Phone number
                <input
                  name="phone"
                  value={form.phone}
                  onChange={update}
                  placeholder="Your phone number"
                  required
                  pattern="[0-9+() -]{8,}"
                />
              </label>
            </div>
            <label>
              Email address
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={update}
                placeholder="you@example.com"
              />
            </label>
            <label>
              Course you're interested in
              <input
                name="course"
                value={form.course}
                onChange={update}
                placeholder="e.g. Web Development"
              />
            </label>
            <label>
              Your message
              <textarea
                name="message"
                value={form.message}
                onChange={update}
                placeholder="Tell us a little about your goals..."
                rows="4"
              />
            </label>
            <button className="button form-submit" type="submit">
              Send enquiry <ArrowUpRight size={18} />
            </button>
            <small className="form-note">
              This demo form opens WhatsApp with your details. It does not store
              submissions.
            </small>
          </form>
        </div>
      </section>
    </>
  );
}
