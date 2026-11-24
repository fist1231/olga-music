import { Link } from "react-router-dom";
import Staff from "../components/Staff.jsx";
import { bio, credentials, timeline } from "../data/studio.js";
import "./About.css";

export default function About() {
  return (
    <>
      <section className="container about-hero">
        <div className="about-copy">
          <h1>About Olga</h1>
          <p className="lede">
            A state-certified music educator and member of MTNA and NVMTA, teaching piano for more than 25 years in
            Ukraine and the US.
          </p>
          <p className="about-bio">{bio.intro}</p>
        </div>
        <figure className="about-photo">
          <img
            src="/images/olga-grand.webp"
            alt="Olga Tislina at a grand piano, turning a page of sheet music"
            width="622"
            height="1082"
          />
        </figure>
      </section>

      <section className="section-band about-path" aria-labelledby="path-title">
        <div className="container">
          <Staff />
          <h2 id="path-title">A life at the piano</h2>
          <ol className="path">
            {timeline.map((t) => (
              <li key={t.when}>
                <span className="path-when">{t.when}</span>
                <p>{t.what}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container about-quote" aria-label="In Olga’s words">
        <blockquote>
          <p>{bio.closing}</p>
          <footer>Olga Tislina, Piano Teacher</footer>
        </blockquote>
        <ul className="about-creds">
          {credentials.map((c) => (
            <li key={c.label}>
              <strong>{c.label}</strong> {c.detail}
            </li>
          ))}
        </ul>
        <Link to="/contact" className="btn btn-primary">
          Book a first meeting
        </Link>
      </section>
    </>
  );
}
