"use client";

import { useCart } from "@/context/CartContext";
import { useEffect, useRef } from "react";
import styles from "./ProductDetailModal.module.css";
import Image from "next/image";
import React from "react";

export default function ProductDetailModal() {
  const { selectedProduct, setSelectedProduct, addToCart } = useCart();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProduct) {
      // Prevent body scrolling when modal is open
      document.body.style.overflow = "hidden";
      dialog.showModal();
    } else {
      document.body.style.overflow = "";
      if (dialog.open) {
        dialog.close();
      }
    }
  }, [selectedProduct]);

  // Handle manual dialog closing (e.g. Escape key, which is natively handled but triggers close event)
  const handleClose = () => {
    setSelectedProduct(null);
  };

  // Fallback for browsers that do not support closedby="any"
  const handleDialogClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Ignore if click is on a child element
    if (event.target !== dialog) return;

    // Check if the click coordinates fall within the dialog content
    const rect = dialog.getBoundingClientRect();
    const isDialogContent =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;

    if (!isDialogContent) {
      setSelectedProduct(null);
    }
  };

  if (!selectedProduct) return null;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      onClose={handleClose}
      onClick={handleDialogClick}
      aria-labelledby="modal-title"
    >
      <div className={styles.modalContent}>
        {/* Close Button */}
        <button
          className={styles.closeBtn}
          onClick={() => setSelectedProduct(null)}
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>

        <div className={styles.grid}>
          {/* Left Column: Image */}
          <div className={styles.imageSection}>
            <div className={styles.imageWrapper}>
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className={styles.image}
                priority
              />
            </div>
          </div>

          {/* Right Column: Info */}
          <div className={styles.infoSection}>
            <div className={`${styles.categoryBadge} glassBadge`}>{selectedProduct.category}</div>
            
            <h2 id="modal-title" className={styles.title}>
              {selectedProduct.title}
            </h2>
            
            <div className={styles.priceRow}>
              <span className={styles.price}>{selectedProduct.price}</span>
              <span className={styles.availability}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: "4px", verticalAlign: "middle", color: "var(--green)"}}><polyline points="20 6 9 17 4 12"></polyline></svg>
                Instant Digital Access
              </span>
            </div>

            <div className={styles.divider} />

            <div className={styles.descriptionSection}>
              <h3>Description</h3>
              <p className={styles.description}>{selectedProduct.description}</p>
            </div>

            <div className={styles.features}>
              <div className={styles.featureItem}>
                <span className={styles.featureIcon}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                </span>
                <div>
                  <h4>High Resolution</h4>
                  <p>Lossless quality format assets</p>
                </div>
              </div>
              <div className={styles.featureItem}>
                <span className={styles.featureIcon}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"></path><path d="M12 17C14.7614 17 17 14.7614 17 12C17 9.23858 14.7614 7 12 7C9.23858 7 7 9.23858 7 12C7 14.7614 9.23858 17 12 17Z"></path><circle cx="12" cy="12" r="1"></circle></svg>
                </span>
                <div>
                  <h4>Commercial License</h4>
                  <p>Use in personal or client projects</p>
                </div>
              </div>
            </div>

            <button
              className={styles.addToCartBtn}
              onClick={() => {
                addToCart(selectedProduct);
                setSelectedProduct(null); // Close details modal after adding to cart
              }}
            >
              Add to Lab Cart
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
