"use client";

import { motion } from "framer-motion";
import styles from "./FloatingStickers.module.css";
import Image from "next/image";
import React from "react";
import { usePathname } from "next/navigation";

const stickersList = [
  { id: 1, image: "/stickers/sticker.png", size: 90, style: { left: "4vw", top: "12vh", rotate: -10 } },
  { id: 2, image: "/stickers/sticker2.png", size: 140, style: { right: "5vw", top: "25vh", rotate: 12 } },
  { id: 3, image: "/stickers/sticker3.png", size: 80, style: { left: "3vw", top: "42vh", rotate: -5 } },
  { id: 4, image: "/stickers/sticker4.png", size: 130, style: { right: "6vw", top: "52vh", rotate: 18 } },
  { id: 5, image: "/stickers/sticker5.png", size: 70, style: { left: "8vw", top: "78vh", rotate: 22 } },
  { id: 6, image: "/stickers/sticker6.png", size: 110, style: { right: "10vw", top: "82vh", rotate: -8 } },
  { id: 7, image: "/stickers/sticker7.png", size: 120, style: { right: "22vw", top: "70vh", rotate: -15 } },
];

export default function FloatingStickers() {
  const pathname = usePathname();
  const isProductsPage = pathname === "/products";
  const isDetailsPage = pathname.startsWith("/products/");
  const isCheckoutPage = pathname === "/checkout";

  // Hide stickers on products lists, details, and checkout to completely prevent product/input overlaps
  if (isProductsPage || isDetailsPage || isCheckoutPage) {
    return null;
  }

  return (
    <div className={styles.overlayContainer}>
      {stickersList.map((sticker) => (
        <motion.div
          key={sticker.id}
          className={styles.stickerCard}
          drag
          dragMomentum={false}
          whileHover={{ scale: 1.08 }}
          whileDrag={{ scale: 1.15, cursor: "grabbing", zIndex: 99999 }}
          style={sticker.style}
        >
          <div className={styles.dieCut}>
            <Image
              src={sticker.image}
              alt={`Draggable Sticker ${sticker.id}`}
              width={sticker.size}
              height={sticker.size}
              className={styles.stickerImg}
              draggable={false}
              priority
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
