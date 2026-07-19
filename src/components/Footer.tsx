import styles from "./Footer.module.css";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.brandLogo}>
            <Image src="/Logo.png" alt="Roman Labs Logo" width={150} height={42} className={styles.logoImg} />
          </div>
          <span className={styles.brandTagline}>
            Digital Products by Ronit Kaushal
          </span>
        </div>

        {/* Lab */}
        <div className={styles.column}>
          <h4 className={styles.columnTitle}>Lab Navigation</h4>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/products">Products</Link>
          <Link href="/reel">Reel</Link>
          <Link href="/contact">Contact Us</Link>
        </div>

        {/* Legal */}
        <div className={styles.column}>
          <h4 className={styles.columnTitle}>Legal</h4>
          <Link href="#">Terms & Conditions</Link>
          <Link href="#">Privacy Policy</Link>
          <Link href="#">Refund Policy</Link>
        </div>

        {/* Support */}
        <div className={styles.column}>
          <h4 className={styles.columnTitle}>Support</h4>
          <Link href="#">Help Center</Link>
          <Link href="#">Track Order</Link>
          <Link href="#">DMCA</Link>
        </div>

        {/* Social */}
        <div className={styles.socialColumn}>
          <h4 className={styles.socialTitle}>Follow The Lab</h4>
          <div className={styles.socials}>
            <a href="#" className={styles.socialBtn} aria-label="Discord">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 20.42 17.29 22H6.71L6 20.42A20.21 20.21 0 0 1 2 12a20.21 20.21 0 0 1 4-8.42L6.71 2h10.58L18 3.58A20.21 20.21 0 0 1 22 12a20.21 20.21 0 0 1-4 8.42Z"></path><circle cx="9" cy="11" r="1.5"></circle><circle cx="15" cy="11" r="1.5"></circle></svg>
            </a>
            <a href="#" className={styles.socialBtn} aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#" className={styles.socialBtn} aria-label="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"></path><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path></svg>
            </a>
            <a href="#" className={styles.socialBtn} aria-label="YouTube">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <span className={styles.copyright}>
          &copy; {new Date().getFullYear()} Roman Labs. All Rights Reserved.
        </span>
        <span className={styles.keepExperimenting}>
          Keep Experimenting.
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginLeft: "6px", display: "inline-block", verticalAlign: "middle"}}><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>
        </span>
      </div>
    </footer>
  );
}
