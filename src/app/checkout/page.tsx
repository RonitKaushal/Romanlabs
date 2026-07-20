"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import styles from "./checkout.module.css";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, getCartTotal, clearCart, updateQuantity, removeFromCart } = useCart();
  
  const [step, setStep] = useState<"checkout" | "processing" | "success">("checkout");
  
  // Checkout Form states
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  
  // Order Confirmation states
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [orderDate, setOrderDate] = useState("");
  const [purchasedItems, setPurchasedItems] = useState<typeof cart>([]);
  const [purchasedTotal, setPurchasedTotal] = useState(0);
  const [buyerEmail, setBuyerEmail] = useState("");
  const [buyerName, setBuyerName] = useState("");
  
  // Promo code discount states
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState("");
  const [promoError, setPromoError] = useState("");
  const [purchasedPromo, setPurchasedPromo] = useState("");
  const [purchasedDiscount, setPurchasedDiscount] = useState(0);

  // Email Simulation states
  const [emailStatus, setEmailStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [emailProgress, setEmailProgress] = useState(0);

  const handleApplyPromo = (e: React.MouseEvent) => {
    e.preventDefault();
    setPromoError("");
    const cleaned = promoCode.trim().toUpperCase();
    if (cleaned === "ROMAN50") {
      setDiscount(0.50);
      setAppliedPromo("ROMAN50 (50% OFF)");
    } else if (cleaned === "LAB30") {
      setDiscount(0.30);
      setAppliedPromo("LAB30 (30% OFF)");
    } else if (cleaned === "FREECOVERS") {
      setDiscount(1.00);
      setAppliedPromo("FREECOVERS (100% OFF)");
    } else {
      setPromoError("Invalid code. Try ROMAN50, LAB30");
    }
  };

  // Handle Form Submission
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !fullName || !address || !cardNumber || !cardExpiry || !cardCvc) {
      alert("Please fill in all checkout details.");
      return;
    }
    
    // Generate unique invoice number and date on order creation
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setInvoiceNumber(`#RL-2026-${randomNum}`);
    
    const today = new Date();
    const formatted = today.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    setOrderDate(formatted);
    
    // Save current cart snapshot for the invoice display before clearing
    setPurchasedItems([...cart]);
    setPurchasedPromo(appliedPromo);
    setPurchasedDiscount(getCartTotal() * discount);
    setPurchasedTotal(getCartTotal() * (1 - discount));
    
    setBuyerEmail(email);
    setBuyerName(fullName);
    
    // Move to processing
    setStep("processing");
  };

  // Simulate payment processing
  useEffect(() => {
    if (step === "processing") {
      const timer = setTimeout(() => {
        setStep("success");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  // Simulate email invoice sending
  useEffect(() => {
    if (step === "success" && emailStatus === "idle") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEmailStatus("sending");
      
      const interval = setInterval(() => {
        setEmailProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setEmailStatus("sent");
            return 100;
          }
          return prev + 10;
        });
      }, 250);
      
      return () => clearInterval(interval);
    }
  }, [step, emailStatus]);

  const subtotal = getCartTotal();

  // Return to shop
  const handleFinished = () => {
    clearCart();
    router.push("/");
  };

  if (step === "checkout" && cart.length === 0) {
    return (
      <div className={styles.emptyContainer}>
        <div className={styles.emptyCard}>
          <h2>Your Cart is Empty</h2>
          <p>You cannot checkout with an empty laboratory cart.</p>
          <button onClick={() => router.push("/")} className={styles.backBtn}>
            Return to shop
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className={`${styles.container} lineLayout`}>
      {/* ──────────────── CHECKOUT STEP ──────────────── */}
      {step === "checkout" && (
        <div className={styles.checkoutLayout}>
          <div className={styles.formSection}>
            <h1 className={styles.title}>Secure Checkout</h1>
            
            <form onSubmit={handlePlaceOrder} className={styles.form}>
              <div className={styles.formGroup}>
                <h3 className={styles.sectionTitle}>1. Contact Information</h3>
                <div className={styles.inputRow}>
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder="user@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <h3 className={styles.sectionTitle}>2. Billing Information</h3>
                <div className={styles.inputRow}>
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="John Doe"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div className={styles.inputRow}>
                  <label htmlFor="address">Billing Address</label>
                  <input
                    type="text"
                    id="address"
                    required
                    placeholder="123 Lab St, Cyber City, NY"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <h3 className={styles.sectionTitle}>3. Credit Card Payment</h3>
                <div className={styles.inputRow}>
                  <label htmlFor="card">Card Number</label>
                  <input
                    type="text"
                    id="card"
                    required
                    placeholder="4111 2222 3333 4444"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                  />
                </div>
                <div className={styles.cardMetaRow}>
                  <div className={styles.inputRow}>
                    <label htmlFor="expiry">Expiry Date</label>
                    <input
                      type="text"
                      id="expiry"
                      required
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                    />
                  </div>
                  <div className={styles.inputRow}>
                    <label htmlFor="cvc">CVC</label>
                    <input
                      type="password"
                      id="cvc"
                      required
                      placeholder="•••"
                      maxLength={4}
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Place Order · ${(subtotal - subtotal * discount).toFixed(2)}
              </button>
            </form>
          </div>

          {/* Right Summary column */}
          <div className={styles.summarySection}>
            <h3 className={styles.summaryHeading}>Order Summary</h3>
            <div className={styles.summaryList}>
              {cart.map((item) => (
                <div key={item.product.id} className={styles.summaryItem}>
                  <div className={styles.summaryImageWrapper}>
                    <Image
                      src={item.product.image}
                      alt={item.product.title}
                      width={50}
                      height={50}
                      className={styles.summaryImage}
                    />
                  </div>
                  <div className={styles.summaryDetails}>
                    <h4>{item.product.title}</h4>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "4px" }}>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        style={{ border: "1px solid var(--black-border)", width: "20px", height: "20px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", color: "var(--gray-light)", cursor: "pointer" }}
                      >
                        –
                      </button>
                      <span style={{ fontSize: "0.85rem", fontWeight: "bold" }}>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        style={{ border: "1px solid var(--black-border)", width: "20px", height: "20px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.8rem", color: "var(--gray-light)", cursor: "pointer" }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px" }}>
                    <span className={styles.summaryPrice}>{item.product.price}</span>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.product.id)}
                      style={{ color: "var(--red)", fontSize: "0.75rem", textTransform: "uppercase", cursor: "pointer" }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.summaryDivider} />

            {/* Promo Code Input block */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
              <div style={{ display: "flex", gap: "10px" }}>
                <input
                  type="text"
                  placeholder="PROMO CODE (e.g. ROMAN50)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  style={{ flex: 1, backgroundColor: "var(--black-lighter)", border: "1px solid var(--black-border)", color: "var(--white)", padding: "10px 14px", fontSize: "0.85rem", outline: "none" }}
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  style={{ backgroundColor: "var(--white)", color: "var(--black)", padding: "10px 16px", fontWeight: "bold", fontSize: "0.85rem", textTransform: "uppercase", cursor: "pointer" }}
                >
                  Apply
                </button>
              </div>
              {appliedPromo && <p style={{ fontSize: "0.85rem", color: "var(--green)" }}>✓ Applied: {appliedPromo}</p>}
              {promoError && <p style={{ fontSize: "0.85rem", color: "var(--red)" }}>✗ {promoError}</p>}
            </div>

            <div className={styles.summaryDivider} />

            <div className={styles.pricingRows}>
              <div className={styles.pricingRow}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className={styles.pricingRow} style={{ color: "var(--green)" }}>
                  <span>Discount ({appliedPromo})</span>
                  <span>-${(subtotal * discount).toFixed(2)}</span>
                </div>
              )}
              <div className={styles.pricingRow}>
                <span>Tax (Digital Delivery)</span>
                <span>$0.00</span>
              </div>
              <div className={`${styles.pricingRow} ${styles.pricingTotal}`}>
                <span>Total</span>
                <span>${(subtotal - subtotal * discount).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────── PROCESSING STEP ──────────────── */}
      {step === "processing" && (
        <div className={styles.processingContainer}>
          <div className={styles.scannerCard}>
            <div className={styles.scannerLine} />
            <div className={styles.scanLogo}>RL</div>
            <h2>Processing Payment</h2>
            <p>Verifying secure digital token credentials. Please hold...</p>
          </div>
        </div>
      )}

      {/* ──────────────── SUCCESS STEP (INVOICE & EMAIL) ──────────────── */}
      {step === "success" && (
        <div className={styles.successContainer}>
          {/* Email Notification Panel */}
          <div className={styles.emailNotification}>
            {emailStatus === "sending" && (
              <div className={styles.emailSending}>
                <span className={styles.emailIcon}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </span>
                <div className={styles.progressWrapper}>
                  <span>Simulating invoice dispatch to <strong>{buyerEmail}</strong>...</span>
                  <div className={styles.progressBar}>
                    <div className={styles.progressFill} style={{ width: `${emailProgress}%` }} />
                  </div>
                </div>
              </div>
            )}
            
            {emailStatus === "sent" && (
              <div className={styles.emailSent}>
                <span className={styles.sentIcon}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: "4px", verticalAlign: "middle"}}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                </span>
                <p>
                  Success! An official copy of this invoice has been sent to your email: <strong>{buyerEmail}</strong>.
                </p>
              </div>
            )}
          </div>

          {/* Printable Invoice Card */}
          <div className={styles.invoiceCard} id="invoice-print-area">
            <header className={styles.invoiceHeader}>
              <div className={styles.invoiceBranding}>
                <div className={styles.invoiceLogo}>
                  <Image src="/Logo.png" alt="Roman Labs Logo" width={40} height={40} style={{objectFit: "contain"}} />
                </div>
                <div>
                  <h2>ROMAN LABS</h2>
                  <span>Creative Digital Assets</span>
                </div>
              </div>
              <div className={styles.invoiceMeta}>
                <h3>INVOICE</h3>
                <span>No: {invoiceNumber}</span>
                <span>Date: {orderDate}</span>
              </div>
            </header>

            <div className={styles.invoiceDivider} />

            <div className={styles.invoiceAddresses}>
              <div>
                <h4>Issued By</h4>
                <p>Roman Labs Co.</p>
                <p>100 Digital Boulevard</p>
                <p>billing@romanlabs.dev</p>
              </div>
              <div>
                <h4>Billed To</h4>
                <p>{buyerName}</p>
                <p>{address}</p>
                <p>{buyerEmail}</p>
              </div>
            </div>

            {/* Itemized Table */}
            <table className={styles.invoiceTable}>
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Qty</th>
                  <th>Unit Price</th>
                  <th className={styles.textRight}>Total</th>
                </tr>
              </thead>
              <tbody>
                {purchasedItems.map((item) => {
                  const priceNum = parseFloat(item.product.price.replace("$", ""));
                  const totalRowPrice = priceNum * item.quantity;
                  return (
                    <tr key={item.product.id}>
                      <td>
                        <div className={styles.tableItemInfo}>
                          <Image src={item.product.image} alt={item.product.title} width={30} height={30} className={styles.tableImg} />
                          <div>
                            <strong>{item.product.title}</strong>
                            <span>{item.product.category}</span>
                          </div>
                        </div>
                      </td>
                      <td>{item.quantity}</td>
                      <td>{item.product.price}</td>
                      <td className={styles.textRight}>${totalRowPrice.toFixed(2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div className={styles.invoiceDivider} />

            {/* Total */}
            <div className={styles.invoiceTotalRow}>
              <div>
                <h4>Thank you for your order!</h4>
                <p>Your cover order is confirmed. Digital files and physical dispatch details appear below where applicable.</p>
              </div>
              <div className={styles.totalCalculations}>
                <div className={styles.calcRow}>
                  <span>Subtotal</span>
                  <span>${(purchasedTotal + purchasedDiscount).toFixed(2)}</span>
                </div>
                {purchasedPromo && (
                  <div className={styles.calcRow} style={{ color: "var(--green)" }}>
                    <span>Discount ({purchasedPromo})</span>
                    <span>-${purchasedDiscount.toFixed(2)}</span>
                  </div>
                )}
                <div className={styles.calcRow}>
                  <span>Taxes (Digital Delivery)</span>
                  <span>$0.00</span>
                </div>
                <div className={`${styles.calcRow} ${styles.calcTotal}`}>
                  <span>Grand Total</span>
                  <span>${purchasedTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className={styles.invoiceDivider} />

            {/* Unlocked Digital Downloads */}
            <div className={styles.downloadsSection}>
              <h3>Your Secure Downloads</h3>
              <div className={styles.downloadGrid}>
                {purchasedItems.map((item) => (
                  <div key={item.product.id} className={styles.downloadCard}>
                    <div className={styles.downloadDetails}>
                      <strong>{item.product.title}</strong>
                      <span>Ready for download · ZIP file</span>
                    </div>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        alert(`Downloading digital asset package for ${item.product.title}...`);
                      }}
                      className={styles.downloadBtn}
                    >
                      Download Assets
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className={styles.successActions}>
            <button onClick={() => window.print()} className={styles.printBtn}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: "8px", verticalAlign: "middle"}}><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
              Print Invoice
            </button>
            <button onClick={handleFinished} className={styles.finishBtn}>
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
