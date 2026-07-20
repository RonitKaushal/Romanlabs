"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import styles from "./CartDrawer.module.css";
import Image from "next/image";
import React from "react";
import Link from "next/link";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    getCartTotal,
  } = useCart();

  const total = getCartTotal();

  // Close on Escape key
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isCartOpen) {
        closeCart();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen, closeCart]);

  React.useEffect(() => {
    if (!isCartOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isCartOpen]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.aside
            className={styles.drawer}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
          >
            <div className={styles.header}>
              <div className={styles.titleBlock}>
                <span className={styles.eyebrow}>ORDER VESSEL / ACTIVE</span>
                <h2 className={styles.title} id="cart-drawer-title">
                  Cart <span className={styles.itemCount}>{cart.reduce((sum, item) => sum + item.quantity, 0).toString().padStart(2, "0")}</span>
                </h2>
              </div>
              <button className={styles.closeBtn} onClick={closeCart} aria-label="Close cart">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>

            <div className={styles.content}>
              {cart.length === 0 ? (
                <div className={styles.emptyState}>
                  <div className={styles.emptyIcon}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: "var(--gray)"}}><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                  </div>
                  <p className={styles.emptyText}>Your laboratory cart is empty.</p>
                  <button className={styles.shopBtn} onClick={closeCart}>
                    Explore Experiments
                  </button>
                </div>
              ) : (
                <div className={styles.itemList}>
                  {cart.map((item, index) => (
                    <motion.div
                      key={item.product.id}
                      className={styles.item}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 100 }}
                    >
                      <span className={styles.itemIndex}>{(index + 1).toString().padStart(2, "0")}</span>
                      <div className={styles.itemImageContainer}>
                        <Image
                          src={item.product.image}
                          alt={item.product.title}
                          width={120}
                          height={150}
                          className={styles.itemImage}
                        />
                      </div>
                      <div className={styles.itemInfo}>
                        <span className={styles.itemCategory}>{item.product.category}</span>
                        <h4 className={styles.itemTitle}>{item.product.title}</h4>
                        <span className={styles.itemPrice}>{item.product.price}</span>
                        
                        <div className={styles.quantityControls}>
                          <button
                            className={styles.qtyBtn}
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                          >
                            –
                          </button>
                          <span className={styles.qtyCount}>{item.quantity}</span>
                          <button
                            className={styles.qtyBtn}
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <button
                        className={styles.removeBtn}
                        onClick={() => removeFromCart(item.product.id)}
                        aria-label="Remove item"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className={styles.footer}>
                <div className={styles.footerMeta}>
                  <span>ORDER ANALYSIS</span>
                  <span>DIGITAL DELIVERY / READY</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Subtotal</span>
                  <span className={styles.totalPrice}>${total.toFixed(2)}</span>
                </div>
                <p className={styles.taxNotice}>Taxes and digital delivery calculated at checkout.</p>
                <Link href="/checkout" className={styles.checkoutBtn} onClick={closeCart}>
                  Proceed to Checkout <span>↗</span>
                </Link>
                <button className={styles.continueBtn} onClick={closeCart}>
                  Or Continue Exploring
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
