"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import styles from "@/app/products/products.module.css";
import Image from "next/image";
import { PRODUCTS_DATA, Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import Link from "next/link";
import CartDropAnimation, { type CartFlight } from "@/components/CartDropAnimation";

export default function ProductCatalog() {
  const productsPerPage = 15;
  const { addToCart } = useCart();
  const { isDark, toggleTheme } = useTheme();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [maxPrice, setMaxPrice] = useState(30);
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [isCategoryTransitioning, setIsCategoryTransitioning] = useState(false);
  const categoryTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const revealTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [cartFlight, setCartFlight] = useState<CartFlight | null>(null);

  const categories = ["All", "PS5 Covers", "PS4 Covers"];

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsFilterOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    return () => {
      if (categoryTimer.current) clearTimeout(categoryTimer.current);
      if (revealTimer.current) clearTimeout(revealTimer.current);
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const matches = PRODUCTS_DATA.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      const matchesPrice = Number.parseFloat(p.price.replace("$", "")) <= maxPrice;
      return matchesSearch && matchesCategory && matchesPrice;
    });

    return matches.sort((a, b) => {
      if (sortBy === "price-low") return Number.parseFloat(a.price.slice(1)) - Number.parseFloat(b.price.slice(1));
      if (sortBy === "price-high") return Number.parseFloat(b.price.slice(1)) - Number.parseFloat(a.price.slice(1));
      if (sortBy === "name") return a.title.localeCompare(b.title);
      return a.id - b.id;
    });
  }, [search, activeCategory, maxPrice, sortBy]);

  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / productsPerPage));
  const visibleProducts = useMemo(
    () => filteredProducts.slice((currentPage - 1) * productsPerPage, currentPage * productsPerPage),
    [currentPage, filteredProducts]
  );

  const shelves = useMemo(() => {
    const chunked: Product[][] = [];
    for (let i = 0; i < visibleProducts.length; i += 5) {
      chunked.push(visibleProducts.slice(i, i + 5));
    }
    return chunked;
  }, [visibleProducts]);

  const changePage = (page: number) => {
    setCurrentPage(page);
    document.querySelector(`.${styles.header}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const changeCategory = (category: string) => {
    if (category === activeCategory || isCategoryTransitioning) return;
    setIsCategoryTransitioning(true);
    categoryTimer.current = setTimeout(() => {
      setActiveCategory(category);
      setCurrentPage(1);
      revealTimer.current = setTimeout(() => setIsCategoryTransitioning(false), 30);
    }, 500);
  };

  const launchProductToCart = (product: Product, source: HTMLElement) => {
    if (cartFlight) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      addToCart(product);
      return;
    }
    const bounds = source.getBoundingClientRect();
    setCartFlight({
      product,
      left: bounds.left,
      top: bounds.top,
      width: bounds.width,
      height: bounds.height,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    });
  };

  return (
    <main className={styles.container}>
      {/* Overlays */}
      {cartFlight && (
        <CartDropAnimation
          flight={cartFlight}
          onComplete={() => {
            addToCart(cartFlight.product);
            setCartFlight(null);
          }}
        />
      )}

      {/* Image-based laboratory pull switch */}
      <button
        type="button"
        className={styles.pullCableWrapper}
        onClick={toggleTheme}
        aria-label="Pull cable to change laboratory lighting"
        aria-pressed={isDark}
      >
        <span className={styles.switchImageWrap}>
          <Image
            src="/switch-off.png"
            alt=""
            fill
            sizes="126px"
            className={`${styles.switchImage} ${!isDark ? styles.switchVisible : ""}`}
          />
          <Image
            src="/switch-on.png"
            alt=""
            fill
            sizes="126px"
            className={`${styles.switchImage} ${styles.switchOn} ${isDark ? styles.switchVisible : ""}`}
          />
        </span>
      </button>

      {/* Header & Controls Dashboard */}
      <header className={styles.header}>
        <div className={styles.bannerWrapper}>

          <div className={styles.headerContent}>
            <div className={styles.labLabel}>[ PLAYSTATION COVER CATALOG ]</div>
            <h1 className={styles.pageTitle}>Lab Archive</h1>
            <p className={styles.pageDesc}>
              Browse 41 fan-made PS5 and PS4 replacement covers. Artwork and cases only—no games included.
            </p>
          </div>
        </div>

        <div className={styles.controls} style={{ position: "relative" }}>
          <div className={styles.controlsMeta}>
            <span className={styles.resultCount} aria-live="polite">
              {filteredProducts.length.toString().padStart(2, "0")} / {PRODUCTS_DATA.length} artifacts
            </span>
          </div>

          <div className={styles.searchRow}>
            <div className={styles.searchWrapper} style={{ position: "relative" }}>
            <input
              type="text"
              placeholder="Search catalog..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className={styles.searchInput}
              aria-label="Search the product catalog"
            />
            <span className={styles.searchIcon}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </span>
            {search && (
              <button
                type="button"
                className={styles.clearSearch}
                onClick={() => {
                  setSearch("");
                  setCurrentPage(1);
                }}
                aria-label="Clear catalog search"
              >
                ×
              </button>
            )}
            </div>
            <button
              type="button"
              className={styles.openFilterBtn}
              onClick={() => setIsFilterOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={isFilterOpen}
            >
              FILTER
              <span aria-hidden="true">☷</span>
            </button>
          </div>

          <div className={styles.filterGroup}>
            <div className={styles.filters} style={{ position: "relative" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`${styles.filterBtn} glassBadge ${activeCategory === cat ? styles.activeFilter : ""}`}
                onClick={() => {
                  changeCategory(cat);
                }}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
            </div>
          </div>
        </div>
      </header>

      <div
        className={`${styles.filterBackdrop} ${isFilterOpen ? styles.filterBackdropOpen : ""}`}
        onClick={() => setIsFilterOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`${styles.filterPanel} ${isFilterOpen ? styles.filterPanelOpen : ""}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!isFilterOpen}
        aria-labelledby="advanced-filter-title"
      >
        <div className={styles.filterPanelHeader}>
          <div>
            <span>CATALOG CONTROL / 01</span>
            <h2 id="advanced-filter-title">Advanced Filter</h2>
          </div>
          <button type="button" onClick={() => setIsFilterOpen(false)} aria-label="Close filters">×</button>
        </div>

        <div className={styles.filterSection}>
          <span className={styles.panelLabel}>Category</span>
          <div className={styles.panelOptions}>
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={activeCategory === category ? styles.panelOptionActive : ""}
                onClick={() => {
                  changeCategory(category);
                }}
              >
                <span>{category}</span>
                <span>{PRODUCTS_DATA.filter((product) => category === "All" || product.category === category).length}</span>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.filterSection}>
          <label className={styles.priceLabel} htmlFor="maximum-price">
            <span>Maximum price</span>
            <strong>${maxPrice.toFixed(2)}</strong>
          </label>
          <input
            id="maximum-price"
            type="range"
            min="4"
            max="30"
            step="1"
            value={maxPrice}
            onChange={(event) => {
              setMaxPrice(Number(event.target.value));
              setCurrentPage(1);
            }}
          />
          <div className={styles.rangeScale}><span>$4</span><span>$30</span></div>
        </div>

        <div className={styles.filterSection}>
          <label className={styles.panelLabel} htmlFor="sort-products">Sort results</label>
          <select
            id="sort-products"
            value={sortBy}
            onChange={(event) => {
              setSortBy(event.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="featured">Featured / Archive order</option>
            <option value="price-low">Price / Low to high</option>
            <option value="price-high">Price / High to low</option>
            <option value="name">Name / A–Z</option>
          </select>
        </div>

        <div className={styles.filterPanelFooter}>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              setMaxPrice(30);
              setSortBy("featured");
              setCurrentPage(1);
            }}
          >
            RESET
          </button>
          <button type="button" onClick={() => setIsFilterOpen(false)}>
            SHOW {filteredProducts.length} RESULTS
          </button>
        </div>
      </aside>

      {/* Shelves Display */}
      {shelves.length === 0 ? (
        <div className={styles.noResults}>
          <p>No experimental covers match your criteria on these shelves.</p>
          <button
            className={styles.clearBtn}
            onClick={() => {
              setSearch("");
              setActiveCategory("All");
              setMaxPrice(30);
              setSortBy("featured");
              setCurrentPage(1);
            }}
          >
            Reset Shelves
          </button>
        </div>
      ) : (
        <div className={`${styles.shelvesWrapper} ${isCategoryTransitioning ? styles.categoryTransition : ""}`}>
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
                        <div className={styles.productDetailsOverlay}>
                          <span>{product.category}</span>
                          <h3>{product.title}</h3>
                          <p>{product.description}</p>
                          <div><strong>{product.price}</strong><span>VIEW SPECIMEN ↗</span></div>
                        </div>
                        {/* Hover Overlay Button */}
                        <div className={styles.quickAddBtnContainer}>
                          <button
                            className={styles.quickAddBtn}
                            disabled={Boolean(cartFlight)}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              const source = e.currentTarget.closest(`.${styles.coverWrapper}`) as HTMLElement | null;
                              if (source) launchProductToCart(product, source);
                              else addToCart(product);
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

      {filteredProducts.length > 0 && pageCount > 1 && (
        <nav className={styles.pagination} aria-label="Product catalog pagination">
          <button type="button" onClick={() => changePage(currentPage - 1)} disabled={currentPage === 1}>
            ← PREV
          </button>
          <div>
            {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
              <button
                type="button"
                key={page}
                className={currentPage === page ? styles.currentPage : ""}
                onClick={() => changePage(page)}
                aria-current={currentPage === page ? "page" : undefined}
              >
                {page.toString().padStart(2, "0")}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => changePage(currentPage + 1)} disabled={currentPage === pageCount}>
            NEXT →
          </button>
        </nav>
      )}
    </main>
  );
}
