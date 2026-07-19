"use client";

import React, { useState, useMemo } from "react";
import styles from "./products.module.css";
import Image from "next/image";
import { PRODUCTS_DATA, Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import CartDrawer from "@/components/CartDrawer";
import ProductDetailModal from "@/components/ProductDetailModal";
import Link from "next/link";

export default function ProductsPage() {
  const { addToCart } = useCart();
  const { isDark, toggleTheme } = useTheme();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Digital Art", "3D Assets", "Stickers", "UI Resources", "Templates", "Mockups", "Textures", "Icons"];

  // Filter products based on search and category
  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  // Chunk products into rows of exactly 5 items
  const shelves = useMemo(() => {
    const chunked: Product[][] = [];
    for (let i = 0; i < filteredProducts.length; i += 5) {
      chunked.push(filteredProducts.slice(i, i + 5));
    }
    return chunked;
  }, [filteredProducts]);

  return (
    <main className={styles.container}>
      {/* Overlays */}
      <CartDrawer />
      <ProductDetailModal />

      {/* Pull Cable Switch - Fixed at right end of screen */}
      <div className={styles.pullCableWrapper} onClick={toggleTheme}>
        <div className={styles.pullCableLine} />
        <div className={styles.pullCableHandle} />
      </div>

      {/* Header & Controls Dashboard */}
      <header className={styles.header}>
        <div className={styles.bannerWrapper}>

          <div className={`${styles.bannerLightCone} ${isDark ? styles.lightConeOn : styles.lightConeOff}`} />

          <div className={styles.headerContent}>
            <div className={styles.labLabel}>[ DIGITAL COVERS CATALOG ]</div>
            <h1 className={styles.pageTitle}>Lab Archive</h1>
            <p className={styles.pageDesc}>
              Browse our entire collection of 41 experimental digital assets.
            </p>
          </div>
        </div>

        <div className={styles.controls} style={{ position: "relative" }}>
          <div className={styles.searchWrapper} style={{ position: "relative" }}>
            <div className="doodleText" style={{ top: "-32px", left: "5px", transform: "rotate(-3deg)", fontSize: "1.1rem", whiteSpace: "nowrap" }}>
              <svg className="doodleArrow" viewBox="0 0 100 50" width="30" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ marginRight: "6px", transform: "scaleY(-1) rotate(20deg)" }}><path d="M10,10 C30,30 60,30 80,15 M80,15 L70,10 M80,15 L78,25" /></svg>
              Searches faster than lightspeed! 🚀
            </div>
            <input
              type="text"
              placeholder="Search catalog..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
            <span className={styles.searchIcon}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </span>
          </div>

          <div className={styles.filters} style={{ position: "relative" }}>
            <div className="doodleText" style={{ bottom: "-28px", right: "15px", transform: "rotate(2deg)", fontSize: "1.1rem", whiteSpace: "nowrap" }}>
              Filter categories (or click randomly)
              <svg className="doodleArrow" viewBox="0 0 100 50" width="25" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ marginLeft: "6px", transform: "rotate(70deg)" }}><path d="M10,10 C30,30 60,30 80,15 M80,15 L70,10 M80,15 L78,25" /></svg>
            </div>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`${styles.filterBtn} ${activeCategory === cat ? styles.activeFilter : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Shelves Display */}
      {shelves.length === 0 ? (
        <div className={styles.noResults}>
          <p>No experimental covers match your criteria on these shelves.</p>
          <button
            className={styles.clearBtn}
            onClick={() => {
              setSearch("");
              setActiveCategory("All");
            }}
          >
            Reset Shelves
          </button>
        </div>
      ) : (
        <div className={styles.shelvesWrapper}>
          {shelves.map((shelfProducts, shelfIndex) => (
            <div key={shelfIndex} className={styles.shelfRow} style={{ position: "relative" }}>


              {/* Grid of exactly 5 column slots */}
              <div className={styles.shelfGrid}>
                {shelfProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    className={styles.productSlot}
                  >
                    {/* ── Individual Tube Light Fixture ── */}
                    <div className={`${styles.tubeLight} ${isDark ? styles.tubeLightOn : styles.tubeLightOff}`}>
                      <div className={styles.tubeBracketLeft} />
                      <div className={styles.tubeBody}>
                        <div className={styles.tubeDiffuser} />
                      </div>
                      <div className={styles.tubeBracketRight} />
                    </div>
                    {/* Light cone cast down onto product */}
                    <div className={`${styles.lightCone} ${isDark ? styles.lightConeOn : styles.lightConeOff}`} />

                    {/* The Upright Cover Item */}
                    <div className={styles.coverWrapper}>
                      <div className={styles.coverImageContainer}>
                        <Image
                          src={product.image}
                          alt={product.title}
                          fill
                          sizes="(max-width: 480px) 50vw, 20vw"
                          className={styles.coverImage}
                          priority={shelfIndex === 0}
                        />
                        {/* Hover Overlay Button */}
                        <div className={styles.quickAddBtnContainer}>
                          <button
                            className={styles.quickAddBtn}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              addToCart(product);
                            }}
                            aria-label={`Add ${product.title} to cart`}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}

                {/* Pad out incomplete rows with empty spacer slots to maintain 5-column grid alignment */}
                {shelfProducts.length < 5 &&
                  Array.from({ length: 5 - shelfProducts.length }).map((_, idx) => (
                    <div key={`empty-${idx}`} className={styles.emptySlot}>
                      {/* Keep a dormant tube light on empty slots for consistency */}
                      <div className={`${styles.tubeLight} ${styles.tubeLightOff}`}>
                        <div className={styles.tubeBracketLeft} />
                        <div className={styles.tubeBody}>
                          <div className={styles.tubeDiffuser} />
                        </div>
                        <div className={styles.tubeBracketRight} />
                      </div>
                    </div>
                  ))}
              </div>

              {/* Hyper-Realistic 2-Layer Shelf Plate */}
              <div className={styles.glassShelfPlate}>
                <div className={styles.shelfGlassLayer} />
                {/* <div className={styles.shelfMetalSupport} /> */}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
