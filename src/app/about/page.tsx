import Image from "next/image";
import Link from "next/link";
import styles from "./about.module.css";

const capabilities = ["ART DIRECTION", "DIGITAL PRODUCTS", "3D + GAME ART", "IDENTITY SYSTEMS", "DOCUMENT DESIGN", "PHYSICAL MAKING"];
const readings = [["041+", "DIGITAL ARTIFACTS"], ["06", "ACTIVE DISCIPLINES"], ["24/7", "IDEAS OVERHEATING"], ["00", "ROUNDED CORNERS"]];

export default function AboutPage() {
  return (
    <main className={`catalogPage lineLayout ${styles.page}`}>
      <section className={styles.hero}>
        <div className={styles.metaBar}><span>01 / LAB IDENTITY</span><span>ABOUT_FILE.RL</span><span>STATUS / ACTIVE</span></div>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <span className="glassBadge">[ INDEPENDENT CREATIVE LABORATORY ]</span>
            <h1>A LAB FOR<br /><em>USEFUL</em> CHAOS.</h1>
          </div>
          <div className={styles.heroNote}>
            <span>OPERATING STATEMENT</span>
            <p>Roman Labs makes useful things less boring: digital tools, art, documents, objects, and strange little systems people actually want to keep.</p>
          </div>
        </div>
      </section>

      <section className={styles.origin}>
        <div className={styles.specimen}>
          <Image src="/generated/roman-labs-cover-lab.jpg" alt="Roman Labs cover-art laboratory workbench" fill sizes="(max-width: 900px) 100vw, 52vw" className={styles.specimenImage} />
          <span>SPECIMEN / COVER LAB / 014</span>
        </div>
        <div className={styles.originCopy}>
          <span>02 / ORIGIN LOG</span>
          <h2>STARTED AS AN EXPERIMENT. STAYED WEIRD.</h2>
          <p>Roman Labs grew from visual experiments—stickers, interfaces, 3D forms, documents, and posters made because the obvious version felt dead.</p>
          <p>Now it is equal parts marketplace and creative practice: some work is downloadable, some is handmade, and some begins with a brief nobody knows how to label.</p>
        </div>
      </section>

      <section className={styles.capabilities}>
        <div className={styles.sectionHeader}><span>03 / OUTPUT CHANNELS</span><h2>WHAT WE MAKE</h2></div>
        <div className={styles.capabilityGrid}>
          {capabilities.map((item, index) => (
            <div key={item}><span>CAP_{String(index + 1).padStart(2, "0")}</span><h3>{item}</h3><i>↳</i></div>
          ))}
        </div>
      </section>

      <section className={styles.principles}>
        <div className={styles.principleCopy}>
          <span>04 / OPERATING PRINCIPLES</span>
          <h2>FUNCTION FIRST.<br />CHARACTER ALWAYS.</h2>
          <ol>
            {["Make it useful.", "Make it unmistakable.", "Leave evidence of the hand.", "Never polish the life out of it."].map((rule, index) => (
              <li key={rule}><span>0{index + 1}</span>{rule}</li>
            ))}
          </ol>
        </div>
        <div className={styles.readings}>
          {readings.map(([value, label], index) => (
            <div key={label}><span>LAB READING / {index + 1}</span><strong>{value}</strong><small>{label}</small></div>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <div><span>05 / COLLABORATION PORT</span><h2>BRING THE ODD BRIEF.</h2><p>If it sits between product, art, identity, and “we’re not sure what to call it,” it probably belongs here.</p></div>
        <Link href="/contact">OPEN A PROJECT FILE ↗</Link>
      </section>
    </main>
  );
}
