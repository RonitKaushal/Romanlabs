"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "./Navigation.module.css";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Navigation() {
  const { toggleCart, getCartCount } = useCart();
  const { isDark, toggleTheme } = useTheme();
  const cartCount = getCartCount();
  const pathname = usePathname();
  const [isDockCompact, setIsDockCompact] = useState(false);
  const lastScrollY = useRef(0);
  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/blogs", label: "Blogs" },
    { href: "/reel", label: "Reel" },
    { href: "/contact", label: "Contact" },
  ];

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const updateDockSize = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY.current;

      if (currentScrollY <= 24) setIsDockCompact(false);
      else if (delta > 6) setIsDockCompact(true);
      else if (delta < -6) setIsDockCompact(false);

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", updateDockSize, { passive: true });
    return () => window.removeEventListener("scroll", updateDockSize);
  }, []);

  return (
    <>
      <header className={styles.brandHeader}>
        <Link href="/" className={styles.logo} aria-label="Roman Labs home">
          <Image
            src={isDark ? "/Logo.png" : "/Logo_light.png"}
            alt="Roman Labs"
            width={1649}
            height={353}
            className={styles.logoImg}
            priority
          />
        </Link>
      </header>

      <nav className={`${styles.dock} ${isDockCompact ? styles.dockCompact : ""}`} aria-label="Primary navigation">
        <Link
          href="/"
          className={styles.orbControl}
          aria-label="Roman Labs home"
        >
          <Image src="/favicon.png" alt="" width={256} height={256} />
        </Link>

        <div className={styles.links}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname === item.href ? styles.activeLink : ""}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          className={styles.themeControl}
          onClick={toggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          title={isDark ? "Light mode" : "Dark mode"}
        >
          {isDark ? "☼" : "☾"}
        </button>
        <div className={styles.utilityCapsule}>
          <button type="button" className={styles.cartControl} onClick={toggleCart} aria-label={`Open cart with ${cartCount} items`}>
            <span>Lab Cart</span>
            <strong>{cartCount.toString().padStart(2, "0")}</strong>
          </button>
        </div>
      </nav>
    </>
  );
}
