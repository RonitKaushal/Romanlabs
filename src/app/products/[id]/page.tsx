"use client";

import React, { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import styles from "./product-detail.module.css";
import Image from "next/image";
import { PRODUCTS_DATA, Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import ProductDetailModal from "@/components/ProductDetailModal";
import Link from "next/link";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [licenseType, setLicenseType] = useState<"personal" | "commercial" | "extended">("personal");

  const productId = parseInt(params.id as string);

  // Find current product
  const product = useMemo(() => {
    return PRODUCTS_DATA.find((p) => p.id === productId);
  }, [productId]);

  // Find related products in the same category (excluding current)
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return PRODUCTS_DATA
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 3);
  }, [product]);

  // Calculate price based on selected license
  const basePriceNum = product ? parseFloat(product.price.replace("$", "")) : 0;
  const calculatedPrice = useMemo(() => {
    if (licenseType === "commercial") return basePriceNum + 20;
    if (licenseType === "extended") return basePriceNum + 50;
    return basePriceNum;
  }, [basePriceNum, licenseType]);

  if (!product) {
    return (
      <div className={styles.notFoundContainer}>
        <div className={styles.notFoundCard}>
          <h2>Experiment Not Found</h2>
          <p>The product code you are trying to view does not exist in our archives.</p>
          <button onClick={() => router.push("/products")} className={styles.backBtn}>
            Back to Catalog
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    // Customize product fields according to license selection before adding to cart
    const licenseLabels = {
      personal: " (Personal Use)",
      commercial: " (Commercial)",
      extended: " (Extended)",
    };
    
    const customizedProduct: Product = {
      ...product,
      title: `${product.title}${licenseLabels[licenseType]}`,
      price: `$${calculatedPrice.toFixed(2)}`,
    };

    addToCart(customizedProduct);
  };

  return (
    <main className={styles.container}>
      <CartDrawer />
      <ProductDetailModal />

      {/* Back button */}
      <div className={styles.backLinkWrapper}>
        <Link href="/products" className={styles.backLink}>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: "8px", display: "inline-block", verticalAlign: "middle"}}><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          Back to Catalog
        </Link>
      </div>

      <div className={styles.layoutGrid}>
        {/* Left Column: Image Display */}
        <section className={styles.mediaSection}>
          <div className={styles.imageCard}>
            <Image
              src={product.image}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className={styles.image}
              priority
            />
          </div>
        </section>

        {/* Right Column: Info & Form */}
        <section className={styles.infoSection}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px", flexWrap: "wrap" }}>
            <div className={styles.categoryBadge}>{product.category}</div>
            <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="var(--green)" stroke="var(--green)"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="var(--green)" stroke="var(--green)"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="var(--green)" stroke="var(--green)"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="var(--green)" stroke="var(--green)"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="var(--green)" stroke="var(--green)"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              <span style={{ fontSize: "0.75rem", color: "var(--gray-light)", marginLeft: "4px" }}>4.9 (18 reviews)</span>
            </div>
          </div>
          <h1 className={styles.title}>{product.title}</h1>
          
          <div className={styles.priceRow}>
            <span className={styles.price}>${calculatedPrice.toFixed(2)}</span>
            <span className={styles.licenseLabel}>
              {licenseType === "personal" && "Personal License"}
              {licenseType === "commercial" && "Commercial License"}
              {licenseType === "extended" && "Extended License"}
            </span>
          </div>

          <p className={styles.description}>{product.description}</p>

          <div className={styles.divider} />

          {/* License Type Selectors */}
          <div className={styles.licenseSection} style={{ position: "relative" }}>
            <div className="doodleText" style={{ top: "-30px", right: "5px", transform: "rotate(1deg)", fontSize: "1.1rem", whiteSpace: "nowrap" }}>
              For world domination ↗
              <svg className="doodleArrow" viewBox="0 0 100 50" width="22" height="11" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ marginLeft: "5px", transform: "rotate(-10deg)" }}><path d="M10,10 C30,30 60,30 80,15 M80,15 L70,10 M80,15 L78,25" /></svg>
            </div>
            <h3 className={styles.sectionHeading}>Select License Tier</h3>
            <div className={styles.licenseGrid}>
              <button
                className={`${styles.licenseCard} ${licenseType === "personal" ? styles.activeLicense : ""}`}
                onClick={() => setLicenseType("personal")}
              >
                <span className={styles.licenseTitle}>Personal</span>
                <span className={styles.licenseDesc}>Individual use, non-commercial</span>
                <span className={styles.licensePrice}>+ $0.00</span>
              </button>
              <button
                className={`${styles.licenseCard} ${licenseType === "commercial" ? styles.activeLicense : ""}`}
                onClick={() => setLicenseType("commercial")}
              >
                <span className={styles.licenseTitle}>Commercial</span>
                <span className={styles.licenseDesc}>Use in 1 commercial project</span>
                <span className={styles.licensePrice}>+ $20.00</span>
              </button>
              <button
                className={`${styles.licenseCard} ${licenseType === "extended" ? styles.activeLicense : ""}`}
                onClick={() => setLicenseType("extended")}
              >
                <span className={styles.licenseTitle}>Extended</span>
                <span className={styles.licenseDesc}>Unlimited commercial use</span>
                <span className={styles.licensePrice}>+ $50.00</span>
              </button>
            </div>
          </div>

          {/* Add to Cart Actions */}
          <div className={styles.actions}>
            <button className={styles.addToCartBtn} onClick={handleAddToCart}>
              Add to Lab Cart
            </button>
            <button className={styles.instantBuyBtn} onClick={() => {
              handleAddToCart();
              router.push("/checkout");
            }}>
              Instant Checkout
            </button>
          </div>

          {/* Technical Specifications */}
          <div className={styles.specsSection}>
            <h3 className={styles.sectionHeading}>Metadata</h3>
            <div className={styles.specsGrid}>
              <div className={styles.specRow}>
                <span>File Format</span>
                <strong>{product.category === "3D Assets" ? "OBJ, FBX, BLEND" : product.category === "UI Resources" ? "FIG, SVG, CSS" : "PNG, JPG (Lossless)"}</strong>
              </div>
              <div className={styles.specRow}>
                <span>Asset Code</span>
                <strong>RL-EXP-{product.id.toString().padStart(3, "0")}</strong>
              </div>
              <div className={styles.specRow}>
                <span>Delivery</span>
                <strong>Instant secure download</strong>
              </div>
            </div>
          </div>

          {/* Customer Reviews Section */}
          <div className={styles.reviewsSection}>
            <h3 className={styles.sectionHeading}>Reviews</h3>
            <div className={styles.reviewsSummary}>
              <div className={styles.ratingStars}>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="var(--green)" stroke="var(--green)"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="var(--green)" stroke="var(--green)"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="var(--green)" stroke="var(--green)"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="var(--green)" stroke="var(--green)"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="var(--green)" stroke="var(--green)"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              </div>
              <span className={styles.ratingText}>4.9 (18 verified buyer reviews)</span>
            </div>
            <div className={styles.reviewsList}>
              <div className={styles.reviewItem}>
                <div className={styles.reviewHeader}>
                  <strong>PixelGuru</strong>
                  <span>Verified Buyer</span>
                </div>
                <p>&quot;Downloaded this cover and my desk immediately felt 200% more premium. Cat approved.&quot;</p>
              </div>
              <div className={styles.reviewItem}>
                <div className={styles.reviewHeader}>
                  <strong>CyberExplorer</strong>
                  <span>Verified Buyer</span>
                </div>
                <p>&quot;Used this in my client build. They thought I spent 3 weeks rendering it manually. Highly recommend.&quot;</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Recommendations Grid */}
      {relatedProducts.length > 0 && (
        <section className={styles.recommendations}>
          <h2 className={styles.recommendationsTitle}>Related Experiments</h2>
          <div className={styles.recommendationsGrid}>
            {relatedProducts.map((p) => (
              <div key={p.id} className={styles.recommendationCard} onClick={() => router.push(`/products/${p.id}`)}>
                <div className={styles.recImageContainer}>
                  <Image src={p.image} alt={p.title} fill sizes="25vw" className={styles.recImage} />
                </div>
                <div className={styles.recInfo}>
                  <h4>{p.title}</h4>
                  <span className={styles.recPrice}>{p.price}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
