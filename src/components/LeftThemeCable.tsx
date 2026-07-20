"use client";

import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";
import styles from "./LeftThemeCable.module.css";

export default function LeftThemeCable() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className={styles.cable}
      onClick={toggleTheme}
      aria-label="Pull left cable to change laboratory lighting"
      aria-pressed={isDark}
    >
      <span className={styles.images}>
        <Image src="/switch-off.png" alt="" fill sizes="126px" className={`${styles.image} ${!isDark ? styles.visible : ""}`} />
        <Image src="/switch-on.png" alt="" fill sizes="126px" className={`${styles.image} ${isDark ? styles.visible : ""}`} />
      </span>
    </button>
  );
}
