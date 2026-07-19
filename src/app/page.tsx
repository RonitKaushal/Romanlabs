"use client";

import styles from "./page.module.css";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { PRODUCTS_DATA } from "@/data/products";
import ProductGrid from "@/components/ProductGrid";
import StickerWall from "@/components/StickerWall";
import CartDrawer from "@/components/CartDrawer";
import ProductDetailModal from "@/components/ProductDetailModal";
import { useCart } from "@/context/CartContext";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { addToCart, setSelectedProduct } = useCart();

  // Get dynamic subsets of products for different sections
  const latestProducts = PRODUCTS_DATA.slice(0, 6);
  const communityProducts = PRODUCTS_DATA.slice(6, 12);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Hero animations */
      gsap.from(".hero-anim", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        stagger: 0.12,
        delay: 0.2,
      });

      /* Scroll-triggered sections */
      const sections = [
        { trigger: ".latest-section", targets: ".product-anim" },
        { trigger: ".lab-section", targets: ".lab-anim" },
        { trigger: ".features-section", targets: ".feature-anim" },
        { trigger: ".sticker-wall-section", targets: ".sticker-wall-anim" },
        { trigger: ".community-section", targets: ".community-anim" },
        { trigger: ".archive-section", targets: ".archive-anim" },
        { trigger: ".notes-section", targets: ".notes-anim" },
      ];

      sections.forEach(({ trigger, targets }) => {
        if (document.querySelector(trigger)) {
          gsap.from(targets, {
            scrollTrigger: { trigger, start: "top 80%" },
            y: 40,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.08,
          });
        }
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const scrollProducts = (dir: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 220, behavior: "smooth" });
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main ref={mainRef} className={styles.main}>
      {/* Overlays */}
      <CartDrawer />
      <ProductDetailModal />

      {/* ═══════════════════ HERO ═══════════════════ */}
      <section className={styles.hero}>
        {/* Left column */}
        <div className={styles.heroLeft}>
          <div className={`${styles.heroLabel} hero-anim`}>
            Digital Products by <strong style={{ color: "var(--white)" }}>Ronit Kaushal</strong>
          </div>
          <h1 className={styles.heroTitle}>
            <span className={`${styles.heroLine1} hero-anim`}>Crazy Ideas.</span>
            <span className={`${styles.heroLine2} hero-anim`}>Premium</span>
            <span className={`${styles.heroLine3} hero-anim`}>Digital Products.</span>
          </h1>
          <p className={`${styles.heroSub} hero-anim`}>
            We experiment. We break rules. We create digital products
            that don&apos;t exist anywhere else.
          </p>
          <div className={`${styles.heroActions} hero-anim`}>
            <button className={styles.heroBtn} onClick={() => scrollToSection("archive")}>
              Enter the Lab →
            </button>
            <span className={styles.heroScroll}>Scroll to explore ↓</span>
          </div>
        </div>

        {/* Center column - Product mockup */}
        <div className={`${styles.heroCenter} hero-anim`}>
          <div className={styles.productMockup}>
            <Image
              src="/products/art22.png"
              alt="Acid Smiley Mockup"
              fill
              className={styles.imgCover}
              style={{ opacity: 0.6 }}
              priority
            />
            <div className={styles.productMockupOverlay}>
              <span className={styles.mockupBrand}>Roman Labs</span>
              <div className={styles.mockupLogo}>RL</div>
              <div className={styles.mockupExpNum}>
                <span className={styles.mockupExpLabel}>Experiment No. 22</span>
              </div>
              <div className={styles.mockupYear}>2026</div>
            </div>
            <div className={styles.mockupGrunge}></div>
          </div>
        </div>

        {/* Right column - Current experiment */}
        <div className={styles.heroRight}>
          <div className={styles.heroRightLabel}>Current Experiment</div>
          <div className={styles.heroRightTag}>Experiment No. 22</div>
          <div className={styles.heroRightPreview} onClick={() => setSelectedProduct(PRODUCTS_DATA[21])} style={{ cursor: "pointer" }}>
            <Image
              src="/products/art22.png"
              alt="Acid Smiley Pack"
              fill
              className={styles.imgCover}
            />
          </div>
          <h3 className={styles.heroRightTitle}>Acid Smiley Pack</h3>
          <div className={styles.heroRightVol}>Vol. 01</div>
          <div className={styles.heroRightMeta}>Exclusive Drops · Collection</div>
          <button onClick={() => setSelectedProduct(PRODUCTS_DATA[21])} className={styles.heroRightLink}>
            View Drop →
          </button>
        </div>

        {/* Side label */}
        <div className={styles.sideLabel}>Lab Access: Open</div>
      </section>

      {/* ═══════════════════ LATEST EXPERIMENTS ═══════════════════ */}
      <section id="experiments" className={`latest-section ${styles.latestSection}`}>
        <div className={styles.latestHeader}>
          <div className={styles.latestTitleRow}>
            <h2 className={`${styles.latestTitle} product-anim`}>Latest Experiments</h2>
            <span className={`${styles.badge} product-anim`}>New Drop</span>
          </div>
          <button onClick={() => scrollToSection("archive")} className={`${styles.viewAll} product-anim`}>
            View All Experiments <span className={styles.viewAllDot}></span>
          </button>
        </div>

        <div className={styles.scrollContainer}>
          <button
            className={`${styles.scrollArrow} ${styles.scrollArrowLeft}`}
            onClick={() => scrollProducts(-1)}
            aria-label="Scroll left"
          >
            ‹
          </button>

          <div ref={scrollRef} className={styles.productScroll}>
            {latestProducts.map((p, i) => (
              <div
                key={i}
                className={`${styles.productCard} product-anim`}
                onClick={() => setSelectedProduct(p)}
                style={{ cursor: "pointer" }}
              >
                <div className={styles.productImage}>
                  <Image src={p.image} alt={p.title} fill className={styles.imgCover} />
                </div>
                <div className={styles.productInfo}>
                  <div className={styles.productDetails}>
                    <div className={styles.productName}>{p.title}</div>
                    <div className={styles.productPrice}>{p.price}</div>
                  </div>
                  <button
                    className={styles.addBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(p);
                    }}
                    aria-label="Add to cart"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            className={`${styles.scrollArrow} ${styles.scrollArrowRight}`}
            onClick={() => scrollProducts(1)}
            aria-label="Scroll right"
          >
            ›
          </button>
        </div>
      </section>

      {/* ═══════════════════ THE LAB ═══════════════════ */}
      <section id="lab" className={`lab-section ${styles.labSection}`}>
        <div className={styles.labLeft}>
          <h2 className={`${styles.labTitle} lab-anim`}>The Lab</h2>
          <div className={`${styles.labSubtitle} lab-anim`}>Welcome to Roman Labs</div>
          <p className={`${styles.labDesc} lab-anim`}>
            Roman Labs is not an agency. It&apos;s a creative laboratory where
            ideas go wild and digital products are born from experiments.
          </p>
          <button className={`${styles.labBtn} lab-anim`} onClick={() => scrollToSection("archive")}>
            About the Lab →
          </button>
          <div className={styles.labBuilt}>Built Different ✦</div>
        </div>

        <div className={styles.labRight}>
          <div className={styles.labVideoArea}>
            <div className={`${styles.labVideoPlaceholder} lab-anim`}>
              <Image src="/experiment-archive.png" alt="Lab Video" fill className={styles.imgCover} style={{ opacity: 0.4 }} />
              <div className={styles.playButton} style={{ zIndex: 2 }}>▶</div>
            </div>
          </div>

          <div className={`${styles.labRulesCard} lab-anim`}>
            <div className={styles.labRulesTitle}>Lab Rules</div>
            {[
              "Experiment",
              "Break Rules",
              "Create Value",
              "Repeat",
            ].map((rule, i) => (
              <div key={i} className={styles.labRule}>
                <span className={styles.labRuleNum}>{i + 1}.</span>
                {rule}
              </div>
            ))}
            <div className={styles.labStatus}>
              <div className={styles.labStatusLabel}>Lab Status</div>
              <div className={styles.labStatusValue}>Experimenting</div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ THREE FEATURE CARDS ═══════════════════ */}
      <section className={`features-section ${styles.featuresSection}`}>
        {[
          {
            title: "Experiment\nArchive",
            badge: "41 Experiments",
            desc: null,
            image: "/experiment-archive.png",
            btn: "Explore Archive →",
            target: "archive",
          },
          {
            title: "Sticker\nWall",
            badge: "Interactive",
            desc: "Collect. Flex.\nRepeat.",
            image: "/sticker-wall-collage.png",
            btn: "View Sticker Wall →",
            target: "sticker-wall",
          },
          {
            title: "Creative\nPlayground",
            badge: "Free Assets",
            desc: "Tools, Assets &\nResources for\nCreators.",
            image: "/creative-playground.png",
            btn: "Play Now →",
            target: "archive",
          },
        ].map((f, i) => (
          <div key={i} className={`${styles.featureCard} feature-anim`}>
            <h3 className={styles.featureTitle}>
              {f.title.split("\n").map((line, j) => (
                <span key={j}>{line}<br /></span>
              ))}
            </h3>
            {f.badge && <span className={styles.featureBadge}>{f.badge}</span>}
            {f.desc && (
              <p className={styles.featureDesc}>
                {f.desc.split("\n").map((line, j) => (
                  <span key={j}>{line}<br /></span>
                ))}
              </p>
            )}
            <div className={styles.featureImage}>
              <Image src={f.image} alt={f.title} fill className={styles.imgCover} />
            </div>
            <button className={styles.featureBtn} onClick={() => scrollToSection(f.target)}>
              {f.btn}
            </button>
          </div>
        ))}
      </section>

      {/* ═══════════════════ INTERACTIVE STICKER WALL ═══════════════════ */}
      <section id="sticker-wall" className={`sticker-wall-section ${styles.stickerWallSection}`}>
        <div className={`${styles.sectionHeader} sticker-wall-anim`} style={{ position: "relative" }}>
          <div className="doodleText" style={{ top: "-15px", right: "20px", transform: "rotate(3deg)", fontSize: "1.15rem", whiteSpace: "nowrap" }}>
            Drag these around if you are bored. We won&apos;t judge! ☺
            <svg className="doodleArrow" viewBox="0 0 100 50" width="30" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ marginLeft: "6px", transform: "rotate(40deg)" }}><path d="M10,10 C30,30 60,30 80,15 M80,15 L70,10 M80,15 L78,25" /></svg>
          </div>
          <h2 className={styles.sectionTitle}>Interactive Sticker Wall</h2>
          <p className={styles.sectionDesc}>
            Drag, arrange, and design your digital desk space. Every item is a collectable creation.
            Add items directly to your cart to own the original stickers.
          </p>
        </div>
        <div className="sticker-wall-anim">
          <StickerWall />
        </div>
      </section>

      {/* ═══════════════════ COMMUNITY FAVORITES ═══════════════════ */}
      <section className={`community-section ${styles.communitySection}`}>
        <div className={styles.communityHeader} style={{ position: "relative" }}>
          <div className="doodleText" style={{ top: "-38px", left: "150px", transform: "rotate(-4deg)", fontSize: "1.1rem", whiteSpace: "nowrap" }}>
            <svg className="doodleArrow" viewBox="0 0 100 50" width="35" height="17" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ marginRight: "6px", transform: "scaleX(-1) rotate(20deg)" }}><path d="M10,10 C30,30 60,30 80,15 M80,15 L70,10 M80,15 L78,25" /></svg>
            Warning: These sell faster than hotcakes! ⚡
          </div>
          <div className={styles.communityTitleRow}>
            <h2 className={`${styles.communityTitle} community-anim`}>Community Favorites</h2>
            <span className={`${styles.badge} community-anim`}>Best Sellers</span>
          </div>
          <button onClick={() => scrollToSection("archive")} className={`${styles.viewAll} community-anim`}>
            View All <span className={styles.viewAllDot}></span>
          </button>
        </div>

        <div className={styles.communityGrid}>
          {communityProducts.map((p, i) => (
            <div
              key={i}
              className={`${styles.productCard} community-anim`}
              onClick={() => setSelectedProduct(p)}
              style={{ cursor: "pointer" }}
            >
              <div className={styles.productImage}>
                <Image src={p.image} alt={p.title} fill className={styles.imgCover} />
              </div>
              <div className={styles.productInfo}>
                <div className={styles.productDetails}>
                  <div className={styles.productName}>{p.title}</div>
                  <div className={styles.productPrice}>{p.price}</div>
                </div>
                <button
                  className={styles.addBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(p);
                  }}
                  aria-label="Add to cart"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ EXPERIMENT ARCHIVE (ALL 41 PRODUCTS) ═══════════════════ */}
      <section id="archive" className={`archive-section ${styles.archiveSection}`}>
        <div className={`${styles.archiveHeader} archive-anim`}>
          <h2 className={styles.archiveTitle}>Experiment Archive</h2>
          <p className={styles.archiveDesc}>
            A catalog of all 41 digital designs, resources, and templates created in the lab.
            Find UI assets, 3D meshes, collectible art pieces, and custom stickers.
          </p>
        </div>
        <div className="archive-anim">
          <ProductGrid />
        </div>
      </section>

      {/* ═══════════════════ LAB NOTES + JOIN ═══════════════════ */}
      <section id="lab-notes" className={`notes-section ${styles.labNotesSection}`}>
        <div className={styles.labNotesLeft}>
          <h2 className={`${styles.labNotesTitle} notes-anim`}>Lab Notes</h2>
          <p className={`${styles.labNotesSub} notes-anim`}>
            Latest Updates & <span>Experiments</span>
          </p>
          <div className={styles.notesGrid}>
            {[
              { label: "Behind the Experiment", title: "Acid Smiley Pack\nVol. 01" },
              { label: "Design Breakdown", title: "Retro HUD Dashboard\nCollection" },
              { label: "Tools We Use", title: "Our Creative\nStack" },
            ].map((note, i) => (
              <div key={i} className={`${styles.noteCard} notes-anim`}>
                <div className={styles.noteLabel}>{note.label}</div>
                <div className={styles.noteTitle}>
                  {note.title.split("\n").map((line, j) => (
                    <span key={j}>{line}<br /></span>
                  ))}
                </div>
                <a href="#" className={styles.noteLink}>Read More →</a>
              </div>
            ))}
          </div>
        </div>

        <div className={`${styles.joinSection} notes-anim`}>
          <h3 className={styles.joinTitle}>Join The Lab</h3>
          <p className={styles.joinDesc}>
            Get early access to drops, experiments & exclusive deals.
          </p>
          <form className={styles.joinForm} onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your Email"
              className={styles.joinInput}
            />
            <button type="submit" className={styles.joinSubmit}>→</button>
          </form>
          <div className={styles.joinWatermark}>RL</div>
        </div>
      </section>
    </main>
  );
}
