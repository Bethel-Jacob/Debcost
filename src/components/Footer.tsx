import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Logo } from "./Logo";
import { site } from "../data/site";

export function Footer() {
  const { pathname } = useLocation();
  const whatsappNumber = "2348067364403";

  return (
    <>
      {pathname !== "/contact" && (
      <section className="closing-cta">
        <div className="shell closing-cta__inner">
          <div>
            <span className="eyebrow eyebrow--light">
              Plan with confidence
            </span>
            <h2>Bring commercial clarity to your next project.</h2>
          </div>

          <div className="button-row">
            <Link className="button button--light" to="/contact">
              Request a consultation <ArrowRight size={15} />
            </Link>

            <a
              className="button button--ghost-light"
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>
      </section>
      )}

      <footer className="site-footer">
        <div className="shell footer-grid">
          <div className="footer-intro">
            <Logo light />

            <p>{site.description}</p>

            <span>
              <MapPin size={15} /> Kubwa, Abuja
            </span>
          </div>

          <div>
            <h3>Navigate</h3>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/insights">Insights</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div>
            <h3>Expertise</h3>
            <Link to="/services">Cost planning</Link>
            <Link to="/services">Bills of quantities</Link>
            <Link to="/services">Tender evaluation</Link>
            <Link to="/services">Contract administration</Link>
            <Link to="/services">Project oversight</Link>
          </div>

          <div>
            <h3>Start a conversation</h3>

            <a href={`mailto:${site.email}`}>
              <Mail size={14} /> {site.email}
            </a>

            <a href="tel:+2348067364403">
              <Phone size={14} /> {site.phone}
            </a>

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={14} /> WhatsApp
            </a>
          </div>
        </div>

        <div className="shell footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>

          <span>
            Quantity surveying · Cost management · Abuja, Nigeria
          </span>
        </div>
      </footer>
    </>
  );
}