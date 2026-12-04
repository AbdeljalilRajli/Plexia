import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import EmailLine from "../components/EmailLine.jsx";
import Split from "../components/Split.jsx";
import { pageMeta, site } from "../content/site.js";
import { services } from "../content/services.js";
import s from "./contact.module.css";

export const meta = () =>
  pageMeta({
    title: "Start a project",
    path: "/contact",
    description: "Tell Plexia about your project. Plexia is a concept agency: messages reach its designer, Abdeljalil Rajli.",
  });

const steps = [
  { name: "You write", text: "A few lines on what you are making and what you need." },
  { name: "We read", text: "Every message is read by the designer, not a bot." },
  { name: "We reply", text: "An answer by email, with questions or a next step." },
];

// Set this to a real form endpoint (Formspree, Netlify, a serverless function) to turn sending on.
const ENDPOINT = "";

export default function Contact() {
  const formRef = useRef(null);
  const [state, setState] = useState({ kind: "idle", text: "" });

  async function onSubmit(e) {
    e.preventDefault();
    const form = formRef.current;
    if (!form.checkValidity()) {
      form.querySelector(":invalid")?.focus();
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    if (data.get("company")) return; // honeypot

    if (!ENDPOINT) {
      const draft = `From: ${data.get("name")} <${data.get("email")}>\n\n${data.get("message")}`;
      try {
        await navigator.clipboard.writeText(draft);
        setState({ kind: "info", text: "Nothing was sent: this form isn't connected yet. Your message is copied, ready to paste into an email." });
      } catch {
        setState({ kind: "info", text: "Nothing was sent: this form isn't connected yet. Copy your message and email it instead." });
      }
      return;
    }

    setState({ kind: "busy", text: "Sending…" });
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setState({ kind: "ok", text: "Sent. The designer reads every message and replies by email." });
    } catch {
      setState({ kind: "error", text: "The message didn't go through. Nothing was lost: it's still in the form. Try again, or use the email address." });
    }
  }

  return (
    <section className={s.page} aria-labelledby="contact-title">
      <div className={`container ${s.grid}`}>
        <div className={s.aside}>
          <Split as="h1" id="contact-title" className={s.title} text="Start a project." />
          <p className="lead muted" data-reveal style={{ "--i": 2 }}>Tell us what you’re building. Your message reaches Plexia’s designer directly.</p>
          <dl className={s.facts} data-reveal style={{ "--i": 3 }}>
            <div><dt>Who reads it</dt><dd>{site.author}</dd></div>
            <div><dt>Where</dt><dd>{site.city}</dd></div>
            <div><dt>Email</dt><dd><EmailLine size="small" /></dd></div>
          </dl>
          <div className={s.next}>
            <h2 className={s.smallHead} data-reveal>What happens next</h2>
            <ol className={s.steps}>
              {steps.map((x, i) => (
                <li key={x.name} data-reveal style={{ "--i": i }}>
                  <span className={s.stepNo}>{String(i + 1).padStart(2, "0")}</span>
                  <div><h3>{x.name}</h3><p>{x.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div className={s.next}>
            <h2 className={s.smallHead} data-reveal>Or look around first</h2>
            <ul className={s.links} data-reveal>
              <li><a href={site.portfolio} rel="noopener">Portfolio <ArrowUpRight size={16} aria-hidden="true" /></a></li>
              <li><a href={site.links.behanceProfile} rel="noopener">Behance <ArrowUpRight size={16} aria-hidden="true" /></a></li>
              <li><a href={site.links.repo} rel="noopener">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a></li>
            </ul>
          </div>
        </div>

        <form ref={formRef} className={s.form} data-reveal="clip" onSubmit={onSubmit} noValidate data-endpoint={ENDPOINT} method="post" action={ENDPOINT || undefined}>
          <div className={s.field}>
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" type="text" autoComplete="name" required />
          </div>
          <div className={s.field}>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" inputMode="email" autoComplete="email" required />
          </div>
          <fieldset className={s.needs}>
            <legend>What do you need?</legend>
            <div className={s.chips}>
              {services.map((x) => (
                <label key={x.id} className={s.chip}>
                  <input type="checkbox" name="needs" value={x.name} />
                  <span>{x.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className={s.field}>
            <label htmlFor="message">Tell us about the project</label>
            <textarea id="message" name="message" rows={7} required minLength={10} />
          </div>
          <div className={s.trap} aria-hidden="true">
            <label htmlFor="company">Company</label>
            <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <div className={s.submitRow}>
            <button type="submit" className="btn" disabled={state.kind === "busy"}>Send the message</button>
            <p className={s.privacy}>Your name, email and message are used only to reply, and never shared.</p>
          </div>
          <p className={`${s.status} ${s[state.kind] ?? ""}`} role="status" aria-live="polite">{state.text}</p>
          <noscript><p className={s.status}>This form needs JavaScript to send. Use the email address instead.</p></noscript>
        </form>
      </div>
    </section>
  );
}
