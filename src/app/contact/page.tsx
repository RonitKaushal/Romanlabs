"use client";

import { FormEvent, useState } from "react";
import styles from "./contact.module.css";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setError("The request file is missing required information.");
      setStatus("error");
      form.reportValidity();
      return;
    }
    setError("");
    setStatus("sending");
    window.setTimeout(() => setStatus("success"), 900);
  };

  return (
    <main className={`catalogPage lineLayout ${styles.page}`}>
      <section className={styles.hero}>
        <div className={styles.metaBar}><span>01 / REQUEST TERMINAL</span><span>CHANNEL / OPEN</span><span>RESPONSE / 24—72H</span></div>
        <div className={styles.heroGrid}>
          <div><span className="glassBadge">[ NEW COLLABORATION FILE ]</span><h1>SEND THE<br />MESSY BRIEF.</h1></div>
          <p>Strange references, impossible constraints, half-formed sketches, and “we don’t know what this is yet” are all valid inputs.</p>
        </div>
      </section>

      <section className={styles.workspace}>
        <div className={styles.formPanel}>
          <div className={styles.panelHeader}><div><span>02 / INTAKE VESSEL</span><h2>SUBMIT THE BRIEF</h2></div><strong>* REQUIRED</strong></div>
          {status === "success" ? (
            <div className={styles.success} role="status"><span>TRANSMISSION / SUCCESS / 200</span><strong>✓</strong><h2>REQUEST RECEIVED.</h2><p>Your project file is in the lab queue. Expect a reply within 24–72 hours.</p><button onClick={() => setStatus("idle")}>SEND ANOTHER ↗</button></div>
          ) : (
            <form noValidate onSubmit={submit}>
              <div><label htmlFor="name">Name *</label><input id="name" name="name" required autoComplete="name" placeholder="YOUR NAME / ALIAS" disabled={status === "sending"} /></div>
              <div><label htmlFor="email">Email *</label><input id="email" name="email" type="email" required autoComplete="email" placeholder="YOU@DOMAIN.COM" disabled={status === "sending"} /></div>
              <div><label htmlFor="project">Project type *</label><select id="project" name="project" required defaultValue="" disabled={status === "sending"}><option value="" disabled>SELECT OUTPUT</option><option>Brand / graphic design</option><option>Digital product</option><option>3D / game artwork</option><option>Physical / handmade</option><option>Something hard to label</option></select></div>
              <div><label htmlFor="budget">Budget range *</label><select id="budget" name="budget" required defaultValue="" disabled={status === "sending"}><option value="" disabled>SELECT RANGE</option><option>Under ₹25K</option><option>₹25K — ₹75K</option><option>₹75K — ₹2L</option><option>₹2L+</option></select></div>
              <div className={styles.wide}><label htmlFor="message">The messy brief *</label><textarea id="message" name="message" required placeholder="WHAT ARE WE MAKING? WHO IS IT FOR? WHAT SHOULD IT FEEL LIKE?" disabled={status === "sending"} /></div>
              <label className={`${styles.consent} ${styles.wide}`}><input type="checkbox" required />I consent to Roman Labs using this information to reply to this request. *</label>
              {status === "error" && <p role="alert" className={`${styles.error} ${styles.wide}`}>ERROR / {error}</p>}
              <button className={`${styles.submit} ${styles.wide}`} type="submit" disabled={status === "sending"}>{status === "sending" ? "TRANSMITTING..." : "SEND TO THE LAB"}<span>↗</span></button>
            </form>
          )}
        </div>

        <aside className={styles.signals}>
          <div className={styles.signalHeader}><span>03 / DIRECT SIGNALS</span><h2>SKIP THE FORM.</h2></div>
          {[["EMAIL","hello@romanlabs.dev","mailto:hello@romanlabs.dev"],["INSTAGRAM","FIND THE LAB","https://www.instagram.com/"],["ETSY","BROWSE MARKETPLACE","https://www.etsy.com/"]].map(([name,value,href]) => (
            <a key={name} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}><span>{name}</span><strong>{value}<i>↗</i></strong></a>
          ))}
          <div className={styles.labHours}><span>LAB HOURS / ASYNCHRONOUS</span><p>Replies usually land within 24–72 hours.<br /><br />28.6139° N / 77.2090° E</p><strong>NO UNPAID SPEC WORK<br />NO NFT PITCHES<br />YES TO STRANGE OBJECTS</strong></div>
        </aside>
      </section>
    </main>
  );
}
