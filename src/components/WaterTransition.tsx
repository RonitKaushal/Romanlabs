"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { usePathname, useRouter } from "next/navigation";
import styles from "./WaterTransition.module.css";

const bubbles = Array.from({ length: 18 }, (_, index) => ({
  left: `${4 + ((index * 29) % 92)}%`,
  size: `${8 + ((index * 13) % 38)}px`,
  delay: `${(index % 7) * 0.12}s`,
  duration: `${1.35 + (index % 5) * 0.22}s`,
}));

export default function WaterTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const [visible, setVisible] = useState(true);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navigationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingNavigation = useRef(false);
  const firstRoute = useRef(true);

  const beginTransition = useCallback((duration = 1500) => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    setVisible(true);
    hideTimer.current = setTimeout(() => setVisible(false), duration);
  }, []);

  useEffect(() => {
    if (firstRoute.current) {
      firstRoute.current = false;
      beginTransition(1500);
      return;
    }

    if (pendingNavigation.current) {
      pendingNavigation.current = false;
      if (hideTimer.current) clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(() => setVisible(false), 650);
      return;
    }

    beginTransition(1250);
  }, [pathname, beginTransition]);

  useEffect(() => {
    const catchNavigation = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest("a[href]") as HTMLAnchorElement | null;
      const nestedControl = target?.closest("button, input, select, textarea, [role='button']");
      if (
        !link ||
        Boolean(nestedControl) ||
        link.target === "_blank" ||
        link.hasAttribute("download") ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return;

      const destination = new URL(link.href, window.location.href);
      const current = new URL(window.location.href);
      const isHashOnly = destination.pathname === current.pathname && destination.search === current.search;
      if (destination.origin !== current.origin || destination.href === current.href || isHashOnly) return;

      event.preventDefault();
      pendingNavigation.current = true;
      beginTransition(2200);
      if (navigationTimer.current) clearTimeout(navigationTimer.current);
      navigationTimer.current = setTimeout(() => {
        router.push(`${destination.pathname}${destination.search}${destination.hash}`);
      }, 1000);
    };

    document.addEventListener("click", catchNavigation, true);
    return () => {
      document.removeEventListener("click", catchNavigation, true);
      if (navigationTimer.current) clearTimeout(navigationTimer.current);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, [beginTransition, router]);

  return (
    <div
      className={`${styles.transition} ${visible ? styles.visible : styles.hidden}`}
      aria-hidden={!visible}
      aria-live="polite"
    >
      <div className={styles.liquid}>
        <div className={styles.waveOne} />
        <div className={styles.waveTwo} />
        <div className={styles.bubbles}>
          {bubbles.map((bubble, index) => (
            <span
              key={index}
              style={{
                "--bubble-left": bubble.left,
                "--bubble-size": bubble.size,
                "--bubble-delay": bubble.delay,
                "--bubble-duration": bubble.duration,
              } as CSSProperties}
            />
          ))}
        </div>
        <div className={styles.wait}>
          <span>LAB SYSTEM / LOADING</span>
          <strong>Hang on!</strong>
          <i />
        </div>
      </div>
    </div>
  );
}
