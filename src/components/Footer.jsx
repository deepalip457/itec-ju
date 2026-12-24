import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Instagram,
  Facebook,
  Linkedin,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link to="/" className="brand">
              <img
                className="brand-mark"
                src={`${import.meta.env.BASE_URL}logo.svg`}
                alt="ITEC coding education logo"
              />
              <span>
                ITEC<small>INDO TECH EDUCATION CENTRE</small>
              </span>
            </Link>
            <p className="muted footer-copy">
              Practical learning. Creative thinking. Skills for what comes next.
            </p>
          </div>
          <div className="footer-links">
            <strong>Explore</strong>
            <Link to="/about">About ITEC</Link>
            <Link to="/courses">Our courses</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-links">
            <strong>Get in touch</strong>
            <span>
              <MapPin size={15} /> D-179, Shankar Nagar, Pipli Chauraha, Pal Road, Jodhpur, 342001,gi Rajasthan, India
            </span>
            <a href="tel:+919116091147">
              <Phone size={15} /> +91 91160 91147
            </a>
            <a href="mailto:iteceducationjodhpur@gmail.com">
              <Mail size={15} /> iteceducationjodhpur@gmail.com
            </a>
          </div>
          <div className="footer-social">
            <strong>Follow the journey</strong>
            <div>
              <a href="#instagram" aria-label="Instagram">
                <Instagram />
              </a>
              <a href="#facebook" aria-label="Facebook">
                <Facebook />
              </a>
              <a href="#linkedin" aria-label="LinkedIn">
                <Linkedin />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ITEC. All rights reserved.</span>
          <span>
            Designed to move you forward <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </footer>
  );
}
