"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import styles from "./StickerWall.module.css";
import { PRODUCTS_DATA } from "@/data/products";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

// Layout coordinates and rotation for each sticker to look natural
const stickerLayouts = [
  { left: "10%", top: "15%", rotate: -15 },
  { left: "28%", top: "45%", rotate: 8 },
  { left: "48%", top: "10%", rotate: -5 },
  { left: "68%", top: "52%", rotate: 18 },
  { left: "80%", top: "20%", rotate: -12 },
  { left: "15%", top: "60%", rotate: 22 },
  { left: "38%", top: "70%", rotate: -10 },
  { left: "55%", top: "55%", rotate: 12 },
  { left: "72%", top: "12%", rotate: -8 },
  { left: "45%", top: "35%", rotate: -18 },
];

export default function StickerWall() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  // Grab the 10 stickers from our products list (IDs 21 to 30)
  const stickers = PRODUCTS_DATA.filter((p) => p.category === "Stickers").slice(0, 10);

  return (
    <div className={styles.wallContainer} ref={containerRef}>
      <div className={styles.gridBackground} />
      
      {stickers.map((sticker, index) => {
        const layout = stickerLayouts[index] || { left: "50%", top: "50%", rotate: 0 };
        return (
          <motion.div
            key={sticker.id}
            className={styles.stickerCard}
            drag
            dragConstraints={containerRef}
            dragElastic={0.1}
            whileHover={{ scale: 1.05, zIndex: 50 }}
            whileDrag={{ scale: 1.15, zIndex: 100, cursor: "grabbing" }}
            style={{
              left: layout.left,
              top: layout.top,
              rotate: layout.rotate,
            }}
          >
            <div className={styles.dieCutBorder}>
              <div className={styles.imageWrapper}>
                <Image
                  src={sticker.image}
                  alt={sticker.title}
                  width={130}
                  height={130}
                  className={styles.stickerImage}
                  draggable={false}
                />
              </div>
              
              <div className={styles.stickerInfo}>
                <span className={styles.stickerTitle}>{sticker.title}</span>
                <button
                  className={styles.addBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(sticker);
                  }}
                  aria-label={`Buy ${sticker.title}`}
                >
                  Collect +
                </button>
              </div>
            </div>
          </motion.div>
        );
      })}

      <div className={styles.instructions}>
        <p>Interactive Sticker Wall</p>
        <span>Grab any sticker, drag it around, and stack them. Click &quot;Collect +&quot; to buy.</span>
      </div>
    </div>
  );
}
