import ContactForm from "../components/ContactForm.jsx";
import Staff from "../components/Staff.jsx";
import { studio } from "../data/studio.js";
import "./Contact.css";

export default function Contact() {
  return (
    <div className="container contact">
      <header className="page-head">
        <h1>Book a first meeting</h1>
        <p>Every new student starts with an initial meeting. Send a message, call, or email to arrange it.</p>
      </header>

      <div className="contact-grid">
        <ContactForm />

        <aside className="contact-direct" aria-label="Call or email">
          <Staff />
          <a className="direct-link" href={studio.phoneHref}>
            <span className="direct-label">Call</span>
            <span className="direct-value">{studio.phone}</span>
          </a>
          <a className="direct-link" href={`mailto:${studio.email}`}>
            <span className="direct-label">Email</span>
            <span className="direct-value">{studio.email}</span>
          </a>
          <div className="direct-link direct-static">
            <span className="direct-label">Studio</span>
            <span className="direct-value">{studio.location}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
