"use client";

import React from "react";
import styles from "./about.module.css";
import { motion } from "framer-motion";
import CartDrawer from "@/components/CartDrawer";
import ProductDetailModal from "@/components/ProductDetailModal";
import Link from "next/link";

export default function AboutPage() {
  const pillars = [
    {
      code: "[ PILLAR-01 ]",
      title: "Visual Dominance",
      desc: "We reject the clean, sterile corporate template. Roman Labs is built on high-fidelity visual impact: bold typography, deep contrast, and neon accents.",
    },
    {
      code: "[ PILLAR-02 ]",
      title: "Tactile Digital Assets",
      desc: "Every wallpaper, sticker pack, and 3D template is treated like a physical artifact. Designed pixel-by-pixel to provide immediate premium tactile feedback.",
    },
    {
      code: "[ PILLAR-03 ]",
      title: "Brutalist Structuring",
      desc: "Zero rounded corners. Sharp structural box dividers. Honest layouts. We design websites that feel like architectural blueprints.",
    },
  ];

  return (
    <main className={styles.container}>
      {/* Overlays */}
      <CartDrawer />
      <ProductDetailModal />

      {/* Hero Section */}
      <header className={styles.header}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={styles.headerContent}
        >
          <div className={styles.labLabel}>[ LABORATORY LOGBOOK · ORIGINS ]</div>
          <h1 className={styles.pageTitle}>The Brand Story</h1>
          <p className={styles.pageDesc}>
            Roman Labs is a creative digital asset catalog and design laboratory directed by Ronit Kaushal. 
            We construct premium graphical, interactive, and spatial components for designers, studios, and developers.
          </p>
        </motion.div>
      </header>

      {/* Brand Grid Section */}
      <section className={styles.gridSection}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className={styles.brandGrid}
        >
          {/* Main Story Box */}
          <div className={`${styles.card} ${styles.largeCard}`}>
            <h3 className={styles.cardTitle}>Our Mission</h3>
            <p>
              Born out of a desire to break away from generic, copy-paste layouts, Roman Labs functions as a
              computational playground. We don&apos;t just sell products; we document design experiments.
            </p>
            <p>
              Whether it&apos;s a handcrafted sticker design, an obsidian shelf model, or a high-res wallpaper pack, 
              each asset is tested rigorously to match our visual and technical standard before being cataloged.
            </p>
            <div className={styles.cardFooter}>
              <span>SECURE LABORATORY SYSTEM v1.2</span>
            </div>
          </div>

          {/* Quick Specs Box */}
          <div className={`${styles.card} ${styles.specsCard}`}>
            <h3 className={styles.cardTitle}>Lab Specifications</h3>
            <div className={styles.specsList}>
              <div className={styles.specItem}>
                <span>Principal Director</span>
                <strong>Ronit Kaushal</strong>
              </div>
              <div className={styles.specItem}>
                <span>Established Date</span>
                <strong>2026.07.18</strong>
              </div>
              <div className={styles.specItem}>
                <span>Active Artifacts</span>
                <strong>41 Premium Releases</strong>
              </div>
              <div className={styles.specItem}>
                <span>Primary Blueprint</span>
                <strong>Next.js & Turbopack</strong>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Three Pillars Section */}
      <section className={styles.pillarsSection}>
        <h2 className={styles.sectionTitle}>Design Principles</h2>
        <div className={styles.pillarsGrid}>
          {pillars.map((p, idx) => (
            <motion.div
              key={idx}
              className={styles.pillarCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              <div className={styles.pillarCode}>{p.code}</div>
              <h3 className={styles.pillarTitle}>{p.title}</h3>
              <p className={styles.pillarDesc}>{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Action CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaCard}>
          <h2>Ready to explore our releases?</h2>
          <p>
            Browse our e-commerce digital inventory. Every purchase supports future creative design exploration.
          </p>
          <Link href="/products" className={styles.ctaBtn}>
            Enter Archive
          </Link>
        </div>
      </section>
    </main>
  );
}
