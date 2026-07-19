"use client";

import React, { useState } from "react";
import styles from "./contact.module.css";
import { motion } from "framer-motion";
import CartDrawer from "@/components/CartDrawer";
import ProductDetailModal from "@/components/ProductDetailModal";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert("Please fill in all required transmission logs.");
      return;
    }

    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
    }, 1800);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setSubject("General Inquiry");
    setMessage("");
    setStatus("idle");
  };

  return (
    <main className={styles.container}>
      {/* Overlays */}
      <CartDrawer />
      <ProductDetailModal />

      {/* Header */}
      <header className={styles.header}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={styles.headerContent}
        >
          <div className={styles.labLabel}>[ LABORATORY ACCESS PORTAL · CONNECT ]</div>
          <h1 className={styles.pageTitle}>Contact Us</h1>
          <p className={styles.pageDesc}>
            Establish a secure channel with the Roman Labs development team. Submit inquiries, custom project requests, or report asset anomalies.
          </p>
        </motion.div>
      </header>

      {/* Main Grid */}
      <section className={styles.gridSection}>
        <div className={styles.contactGrid}>
          {/* Form column */}
          <div className={styles.formContainer}>
            {status !== "success" ? (
              <form onSubmit={handleSubmit} className={styles.contactForm}>
                <h3 className={styles.formHeading}>Secure Message Transmission</h3>

                <div className={styles.inputRow}>
                  <label htmlFor="name">Name / Identifier *</label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="E.g., Agent 041"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={status === "sending"}
                  />
                </div>

                <div className={styles.inputRow}>
                  <label htmlFor="email">Secure Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder="user@network.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={status === "sending"}
                  />
                </div>

                <div className={styles.inputRow}>
                  <label htmlFor="subject">Transmission Subject</label>
                  <select
                    id="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    disabled={status === "sending"}
                    className={styles.selectInput}
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Custom Graphic Design">Custom Graphic Design</option>
                    <option value="3D File Troubleshooting">3D File Troubleshooting</option>
                    <option value="Commercial Licensing">Commercial Licensing</option>
                  </select>
                </div>

                <div className={styles.inputRow}>
                  <label htmlFor="message">Message Payload *</label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    placeholder="Input detailed log here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={status === "sending"}
                  />
                </div>

                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Transmitting..." : "Send Transmission ⚡"}
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={styles.successCard}
              >
                <div className={styles.successIcon}>⚡</div>
                <h2>Transmission Dispatched</h2>
                <p>
                  Your message packet was encrypted and forwarded to the support terminal. 
                  Our digital operators will review the logs within 24 laboratory cycles.
                </p>
                <div className={styles.receiptDetails}>
                  <div>
                    <span>SENDER IDENTIFIER</span>
                    <strong>{name}</strong>
                  </div>
                  <div>
                    <span>ROUTING QUEUE</span>
                    <strong>{subject}</strong>
                  </div>
                </div>
                <button onClick={handleReset} className={styles.resetBtn}>
                  Send Another Transmission
                </button>
              </motion.div>
            )}
          </div>

          {/* Details Sidebar column */}
          <div className={styles.detailsSidebar}>
            <div className={styles.sidebarBlock}>
              <h3 className={styles.sidebarHeading}>Terminal Coordinates</h3>
              <p>Roman Labs digital HQ operates on EST zone guidelines. All digital assets are managed and dispatched from local coordinates.</p>
              <div className={styles.coordinateRow}>
                <span>LAT / LONG</span>
                <strong>40.7128° N, 74.0060° W</strong>
              </div>
            </div>

            <div className={styles.sidebarBlock}>
              <h3 className={styles.sidebarHeading}>Direct Mailboxes</h3>
              <div className={styles.mailboxItem}>
                <span>Support Queries</span>
                <strong>support@romanlabs.dev</strong>
              </div>
              <div className={styles.mailboxItem}>
                <span>Custom Commissions</span>
                <strong>design@romanlabs.dev</strong>
              </div>
              <div className={styles.mailboxItem}>
                <span>Wholesale & License</span>
                <strong>licensing@romanlabs.dev</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
