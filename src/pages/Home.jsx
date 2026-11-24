import { Link } from "react-router-dom";
import { motion } from "motion/react";
import KeyBand from "../components/KeyBand.jsx";
import MiniKeyboard from "../components/MiniKeyboard.jsx";
import Staff from "../components/Staff.jsx";
import { credentials, formatMoney, lessonPlaces, studio, tuition } from "../data/studio.js";
import "./Home.css";

const rise = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
});

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <motion.h1 {...rise(0.12)}>Classical piano lessons in Falls Church.</motion.h1>
            <motion.p className="lede hero-lede" {...rise(0.22)}>
              Private lessons for children and adults with a state-certified music educator, trained in the classical
              Russian piano school and teaching for more than 25 years. In the studio or in your home.
            </motion.p>
            <motion.div className="hero-actions" {...rise(0.3)}>
              <Link to="/contact" className="btn btn-primary">
                Book a first meeting
              </Link>
              <Link to="/lessons" className="text-link">
                See tuition
              </Link>
            </motion.div>
          </div>
          <motion.figure
            className="hero-portrait"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="/images/olga-upright.webp"
              alt="Olga Tislina seated at an upright piano"
              width="574"
              height="800"
              fetchPriority="high"
            />
          </motion.figure>
        </div>
      </section>

      <KeyBand animate />

      <section className="credentials on-dark" data-nav-dark aria-label="Credentials">
        <div className="container">
          <ul className="cred-list">
            {credentials.map((c) => (
              <li key={c.label}>
                <span className="cred-label">{c.label}</span>
                <span className="cred-detail">{c.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section ways" aria-labelledby="ways-title">
        <div className="container">
          <Staff />
          <h2 id="ways-title">Two ways to learn.</h2>
          <p className="lede">Weekly private lessons of 30, 45, or 60 minutes, depending on the student’s age and level.</p>
          <div className="ways-grid">
            {lessonPlaces.map((p) => (
              <article key={p.id} className="way">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section tuition-preview" aria-labelledby="tp-title">
        <div className="container">
          <div className="tp-head">
            <div>
              <Staff />
              <h2 id="tp-title">Tuition, {tuition.year}.</h2>
              <p className="lede">
                Monthly, in {tuition.monthlyPayments} equal payments from {tuition.firstMonth} through {tuition.lastMonth}.
                {` ${tuition.lessonsPerYear}`} weekly lessons a year.
              </p>
            </div>
            <Link to="/lessons" className="btn btn-outline">
              Full tuition &amp; studio policy
            </Link>
          </div>
          <ul className="tp-cards">
            {tuition.rates.map((r) => (
              <li key={r.minutes} className="tp-card">
                <p className="tp-minutes">
                  {r.minutes}
                  <span> min</span>
                </p>
                <dl>
                  <div>
                    <dt>In the studio</dt>
                    <dd>{formatMoney(r.studio)}/mo</dd>
                  </div>
                  <div>
                    <dt>At your home</dt>
                    <dd>{formatMoney(r.home)}/mo</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section play on-dark" data-nav-dark aria-labelledby="play-title">
        <div className="container play-grid">
          <div>
            <h2 id="play-title">Try a scale.</h2>
            <p className="lede">
              Tap or click the keys to play. The sound plays only when you press a key.
              <span className="play-typing"> On a computer, you can also click a key and then type the letters shown.</span>
            </p>
          </div>
          <MiniKeyboard />
        </div>
      </section>

      <section className="section first-meeting" data-nav-dark aria-labelledby="fm-title">
        <div className="container fm-inner">
          <h2 id="fm-title">Every student starts with a first meeting.</h2>
          <p className="lede">Contact Olga to schedule an initial interview.</p>
          <div className="fm-actions">
            <Link to="/contact" className="btn btn-light">
              Book a first meeting
            </Link>
            <a href={studio.phoneHref} className="btn btn-outline">
              Call {studio.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
