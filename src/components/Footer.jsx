import { Link } from "react-router-dom";
import { studio } from "../data/studio.js";
import KeyBand from "./KeyBand.jsx";
import "./Footer.css";

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer on-dark" data-nav-dark>
      <KeyBand size="small" />
      <div className="container footer-inner">
        <div>
          <p className="footer-name">{studio.name}</p>
          <p className="footer-place">{studio.location}</p>
        </div>
        <div className="footer-contact">
          <a href={studio.phoneHref}>{studio.phone}</a>
          <a href={`mailto:${studio.email}`}>{studio.email}</a>
        </div>
        <nav aria-label="Footer" className="footer-links">
          <Link to="/lessons">Lessons &amp; tuition</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
      <div className="container footer-legal">
        <p>
          © {YEAR} {studio.name}
        </p>
      </div>
    </footer>
  );
}
