import { Link } from "react-router-dom";
import CalendarTimeline from "../components/CalendarTimeline.jsx";
import PolicyAccordion from "../components/PolicyAccordion.jsx";
import Staff from "../components/Staff.jsx";
import TuitionTable from "../components/TuitionTable.jsx";
import { calendar, policyAcceptance, studio, tuition } from "../data/studio.js";
import "./Lessons.css";

export default function Lessons() {
  return (
    <>
      <div className="container">
        <header className="page-head">
          <h1>Lessons &amp; tuition</h1>
          <p>
            Weekly private lessons, {tuition.year}. Choose where lessons happen to see the monthly tuition for each lesson
            length.
          </p>
        </header>
      </div>

      <section className="container lessons-tuition" aria-labelledby="tuition-title">
        <h2 id="tuition-title" className="visually-hidden">
          Monthly tuition
        </h2>
        <div className="lt-grid">
          <TuitionTable />
          <aside className="lt-facts" aria-label="Payment details">
            <dl>
              <div>
                <dt>Billing</dt>
                <dd>
                  {tuition.monthlyPayments} equal monthly payments, {tuition.firstMonth}–{tuition.lastMonth}
                </dd>
              </div>
              <div>
                <dt>Lessons</dt>
                <dd>{tuition.lessonsPerYear} weekly lessons a year</dd>
              </div>
              <div>
                <dt>Due</dt>
                <dd>By the {tuition.dueDay}st of each month</dd>
              </div>
              <div>
                <dt>Pay by</dt>
                <dd>{tuition.paymentMethods.join(", ")}</dd>
              </div>
              <div>
                <dt>Late fee</dt>
                <dd>
                  {tuition.lateFeePercent}% after a {tuition.graceDays}-day grace period
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <div className="lt-notes">
          {tuition.notes.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </div>

        <div className="lt-covers">
          <h3>Tuition covers</h3>
          <ul>
            {tuition.covers.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="lt-excluded">{tuition.notIncluded}</p>
        </div>
      </section>

      <section className="section-band" aria-labelledby="calendar-title">
        <div className="container">
          <Staff />
          <h2 id="calendar-title">{calendar.year} calendar</h2>
          <CalendarTimeline />
        </div>
      </section>

      <section className="container lessons-policy" aria-labelledby="policy-title">
        <Staff />
        <h2 id="policy-title">Studio policy</h2>
        <PolicyAccordion />
        <p className="lp-accept">{policyAcceptance}</p>
      </section>

      <section className="lessons-cta on-dark" data-nav-dark>
        <div className="container lc-inner">
          <h2>Ready to begin?</h2>
          <p className="lede">The first step is an initial meeting with Olga.</p>
          <div className="lc-actions">
            <Link to="/contact" className="btn btn-light">
              Book a first meeting
            </Link>
            <a href={`mailto:${studio.email}`} className="text-link">
              {studio.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
