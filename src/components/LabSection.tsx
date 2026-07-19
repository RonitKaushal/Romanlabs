"use client";

import { useEffect, useRef } from "react";
import styles from "./LabSection.module.css";
import gsap from "gsap";

export default function LabSection() {
  const textRef = useRef<HTMLHeadingElement>(null);
  
  useEffect(() => {
    if (!textRef.current) return;
    
    // Split text into words for animation
    const words = textRef.current.innerText.split(" ");
    textRef.current.innerHTML = "";
    
    words.forEach((word) => {
      const span = document.createElement("span");
      span.innerText = word + " ";
      span.className = styles.word;
      textRef.current?.appendChild(span);
    });

    const wordElements = textRef.current.querySelectorAll(`.${styles.word}`);
    
    const ctx = gsap.context(() => {
      gsap.fromTo(wordElements, 
        { color: "rgba(255, 255, 255, 0.2)" },
        {
          color: "#FFFFFF",
          stagger: 0.1,
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
            end: "bottom 50%",
            scrub: true,
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className={styles.labSection}>
      <div className={styles.container}>
        <div className={styles.label}>[ ABOUT THE LAB ]</div>
        <h2 ref={textRef} className={styles.labText}>
          We don&apos;t just build products. We conduct experiments in digital culture, creating unique, collectible assets at the intersection of street art, gaming, and creative technology.
        </h2>
        <div className={styles.markerScribble}></div>
      </div>
    </section>
  );
}
