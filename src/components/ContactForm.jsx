import { useState } from "react";
import { studio } from "../data/studio.js";
import { validate } from "../lib/validate.js";
import "./ContactForm.css";

const FIELD_ORDER = ["name", "email", "phone"];

export const WEB3FORMS_URL = "https://api.web3forms.com/submit";

// Booking / question form, delivered by email through Web3Forms.
// `accessKey` defaults to the site setting; tests pass their own.
export default function ContactForm({ accessKey = studio.web3formsKey }) {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errors, setErrors] = useState({});

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next = validate(Object.fromEntries(data));
    setErrors(next);
    const first = FIELD_ORDER.find((f) => next[f]);
    if (first) {
      form.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    if (data.get("botcheck")) return; // hidden spam trap: only bots tick it
    if (!accessKey) {
      setStatus("unconfigured");
      return;
    }
    data.delete("botcheck");
    data.append("access_key", accessKey);
    data.append("subject", `New message from ${data.get("name")} — piano studio website`);
    data.append("from_name", "Olga Tislina Piano Studio website");
    data.append("replyto", data.get("email"));
    setStatus("sending");
    try {
      const res = await fetch(WEB3FORMS_URL, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      const json = await res.json().catch(() => ({}));
      setStatus(res.ok && json.success !== false ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="cf-done" role="status">
        <h2>Message sent.</h2>
        <p>Thank you. Olga will reply to the email address you entered.</p>
      </div>
    );
  }

  return (
    <form className="cf" onSubmit={onSubmit} noValidate aria-label="Contact Olga">
      <div className="cf-row">
        <Field label="Your name" name="name" autoComplete="name" error={errors.name} required />
        <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} required />
      </div>
      <div className="cf-row">
        <Field label="Phone (optional)" name="phone" type="tel" autoComplete="tel" error={errors.phone} />
        <Field label="Student’s age (optional)" name="student_age" inputMode="numeric" />
      </div>
      <div className="cf-row">
        <label className="cf-field">
          <span>Lesson length</span>
          <select name="lesson_length" defaultValue="Not sure yet">
            <option>Not sure yet</option>
            <option>30 minutes</option>
            <option>45 minutes</option>
            <option>60 minutes</option>
          </select>
        </label>
        <fieldset className="cf-field cf-radios">
          <legend>Where would lessons be?</legend>
          {["In the studio", "At our home", "Not sure yet"].map((v, i) => (
            <label key={v}>
              <input type="radio" name="location" value={v} defaultChecked={i === 2} />
              <span>{v}</span>
            </label>
          ))}
        </fieldset>
      </div>
      {/* Spam trap: hidden from people, bots fill it in. */}
      <input type="checkbox" name="botcheck" className="visually-hidden" tabIndex={-1} aria-hidden="true" />
      <Field
        label="Message (optional)"
        name="message"
        textarea
        placeholder="Experience so far, days that work for you, questions…"
      />

      {status === "unconfigured" && (
        <p className="cf-alert" role="alert">
          The form isn’t connected yet. Please email <a href={`mailto:${studio.email}`}>{studio.email}</a> or call{" "}
          <a href={studio.phoneHref}>{studio.phone}</a>.
        </p>
      )}
      {status === "error" && (
        <p className="cf-alert" role="alert">
          The message didn’t send. Check your connection and try again, or email{" "}
          <a href={`mailto:${studio.email}`}>{studio.email}</a>.
        </p>
      )}

      <button className="btn btn-primary cf-submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

function Field({ label, name, error, textarea, required, ...rest }) {
  const id = `cf-${name}`;
  const Tag = textarea ? "textarea" : "input";
  return (
    <div className={`cf-field ${error ? "has-error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <Tag
        id={id}
        name={name}
        rows={textarea ? 5 : undefined}
        aria-required={required ? "true" : undefined}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        {...rest}
      />
      {error && (
        <p className="cf-error" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}
