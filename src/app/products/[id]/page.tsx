"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { PRODUCTS_DATA, type Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import styles from "./product-detail.module.css";

type ProductOption = "digital" | "physical";
type GalleryView = "artwork" | "case" | "detail";

const REVIEWS = [
  {
    name: "Maya K.",
    date: "12 JUL 2026",
    photo: "/generated/reviews/customer-case-green.jpg",
    text: "The print is sharp, the blacks are deep, and the case arrived without any dents. It looks much better on the shelf than the damaged original sleeve.",
  },
  {
    name: "Jordan R.",
    date: "28 JUN 2026",
    photo: "/generated/reviews/customer-case-red.jpg",
    text: "Exactly the replacement I needed. The artwork feels premium and the seller made the no-game wording very clear before checkout.",
  },
  {
    name: "Arun S.",
    date: "03 JUN 2026",
    photo: "/generated/reviews/customer-case-open.jpg",
    text: "Ordered the physical case for display. Colors are clean, the sleeve fits properly, and the empty case was packed securely.",
  },
];

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [productOption, setProductOption] = useState<ProductOption>("digital");
  const [galleryView, setGalleryView] = useState<GalleryView>("artwork");

  const productId = Number.parseInt(params.id as string, 10);
  const product = useMemo(() => PRODUCTS_DATA.find((entry) => entry.id === productId), [productId]);
  const relatedProducts = useMemo(
    () => product
      ? PRODUCTS_DATA.filter((entry) => entry.platform === product.platform && entry.id !== product.id).slice(0, 3)
      : [],
    [product],
  );

  if (!product) {
    return (
      <main className={styles.notFound}>
        <span>ERROR / COVER FILE MISSING</span>
        <h1>Product not found.</h1>
        <Link href="/">Return to catalog</Link>
      </main>
    );
  }

  const selectedPrice = productOption === "digital" ? product.price : product.physicalPrice;
  const optionLabel = productOption === "digital" ? "Digital Cover Artwork Only" : "Physical Case — No Game";

  const addSelectedProduct = () => {
    const configuredProduct: Product = {
      ...product,
      title: `${product.gameTitle} - ${product.platform}｜${optionLabel}`,
      price: selectedPrice,
    };
    addToCart(configuredProduct);
  };

  const gallery = [
    { id: "artwork" as const, label: "Front artwork" },
    { id: "case" as const, label: "Case mockup" },
    { id: "detail" as const, label: "Print detail" },
  ];

  return (
    <main className={`${styles.page} lineLayout`}>
      <div className={styles.archiveBar}>
        <Link href="/">← ALL COVERS</Link>
        <span>RL–COVER–{product.id.toString().padStart(3, "0")}</span>
        <span>{product.platform} / FAN-MADE REPLACEMENT</span>
      </div>

      <section className={styles.productGrid}>
        <div className={styles.mediaPanel}>
          <div className={styles.mediaHeader}>
            <span>PRODUCT EVIDENCE</span>
            <strong>{gallery.findIndex((item) => item.id === galleryView) + 1} / {gallery.length}</strong>
          </div>

          <div className={`${styles.mainMedia} ${styles[galleryView]}`}>
            {galleryView === "case" && <span className={styles.casePlatform}>{product.platform}</span>}
            <Image
              src={product.image}
              alt={`${product.gameTitle} ${gallery.find((item) => item.id === galleryView)?.label}`}
              fill
              sizes="(max-width: 900px) 100vw, 55vw"
              className={styles.productImage}
              priority
            />
            {galleryView === "case" && <span className={styles.emptyCaseNote}>DISPLAY CASE / NO DISC</span>}
            {galleryView === "detail" && <span className={styles.zoomMark}>300 DPI / MATTE DETAIL</span>}
          </div>

          <div className={styles.thumbnailGrid}>
            {gallery.map((item) => (
              <button
                key={item.id}
                type="button"
                className={galleryView === item.id ? styles.activeThumbnail : ""}
                onClick={() => setGalleryView(item.id)}
                aria-label={`View ${item.label}`}
              >
                <span>{item.label}</span>
                <div className={`${styles.thumbnailImage} ${styles[item.id]}`}>
                  <Image src={product.image} alt="" fill sizes="180px" />
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.infoPanel}>
          <div className={styles.ratingLine}>
            <span className={styles.platformBadge}>{product.platform} COVER</span>
            <span className={styles.stars}>★★★★★</span>
            <span>4.9 / 18 REVIEWS</span>
          </div>

          <h1>{product.title}</h1>
          <p className={styles.description}>{product.description}</p>

          <div className={styles.priceBlock}>
            <span>SELECTED PRICE</span>
            <strong>{selectedPrice}</strong>
            <small>Local taxes calculated at checkout</small>
          </div>

          <fieldset className={styles.optionFieldset}>
            <legend>CHOOSE FORMAT / TWO OPTIONS</legend>
            <button
              type="button"
              className={productOption === "digital" ? styles.activeOption : ""}
              onClick={() => setProductOption("digital")}
            >
              <span><b>01</b><strong>Digital cover artwork only</strong></span>
              <span><small>Print-ready JPG + PDF / instant download</small><em>{product.price}</em></span>
            </button>
            <button
              type="button"
              className={productOption === "physical" ? styles.activeOption : ""}
              onClick={() => setProductOption("physical")}
            >
              <span><b>02</b><strong>Physical case</strong></span>
              <span><small>Printed matte sleeve + new blue case / no game</small><em>{product.physicalPrice}</em></span>
            </button>
          </fieldset>

          <div className={styles.actions}>
            <button type="button" onClick={addSelectedProduct}>ADD SELECTED FORMAT</button>
            <button
              type="button"
              onClick={() => {
                addSelectedProduct();
                router.push("/checkout");
              }}
            >
              BUY NOW ↗
            </button>
          </div>

          <div className={styles.stockLine}>
            <span><i /> MADE TO ORDER</span>
            <span>PHYSICAL DISPATCH / 3–5 BUSINESS DAYS</span>
          </div>

          <section className={styles.details}>
            <div className={styles.sectionTitle}><span>ITEM DETAILS</span><strong>READ BEFORE ORDERING</strong></div>
            <ul>
              <li><span>01</span><p>Fan-made replacement artwork for a standard {product.platform} case. This is not an official publisher product.</p></li>
              <li><span>02</span><p>Physical option includes a new blue plastic case and a professionally printed matte sleeve.</p></li>
              <li><span>03</span><p>Digital option includes high-resolution front, spine, and back artwork prepared at 300 DPI.</p></li>
              <li><span>04</span><p><strong>No game disc is included.</strong> Colors may vary slightly between screens and printed output.</p></li>
            </ul>
          </section>
        </div>
      </section>

      <section className={styles.reviewSection}>
        <div className={styles.reviewSummary}>
          <span>CUSTOMER REVIEWS</span>
          <strong>4.9</strong>
          <div><span className={styles.stars}>★★★★★</span><p>18 review-layout entries<br />Photography below is staged preview imagery.</p></div>
        </div>

        <div className={styles.reviewGrid}>
          {REVIEWS.map((review) => (
            <article key={review.name}>
              <div className={styles.reviewPhoto}>
                <Image src={review.photo} alt="Staged customer-style photo of a game case held in hand" fill sizes="(max-width: 700px) 100vw, 33vw" />
                <span>STAGED PRODUCT PHOTO</span>
              </div>
              <div className={styles.reviewCopy}>
                <span className={styles.stars}>★★★★★</span>
                <p>“{review.text}”</p>
                <footer><strong>{review.name}</strong><span>{review.date} / SAMPLE REVIEW</span></footer>
              </div>
            </article>
          ))}
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className={styles.related}>
          <div className={styles.sectionTitle}><span>MORE {product.platform} COVERS</span><strong>RELATED FILES</strong></div>
          <div className={styles.relatedGrid}>
            {relatedProducts.map((entry) => (
              <Link key={entry.id} href={`/products/${entry.id}`}>
                <div><Image src={entry.image} alt="" fill sizes="33vw" /></div>
                <span>{entry.title}</span>
                <strong>{entry.price} DIGITAL</strong>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
