"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";
import styles from "./CartDropAnimation.module.css";

export interface CartFlight {
  product: Product;
  left: number;
  top: number;
  width: number;
  height: number;
  viewportWidth: number;
  viewportHeight: number;
}

export default function CartDropAnimation({ flight, onComplete }: { flight: CartFlight; onComplete: () => void }) {
  const isCompact = flight.viewportWidth <= 600;
  const cartWidth = isCompact ? 230 : 280;
  const cartHeight = isCompact ? 212 : 258;
  const cartRight = isCompact ? -18 : 10;
  const cartBottom = isCompact ? 2 : 8;
  const parkedCartLeft = flight.viewportWidth - cartRight - cartWidth;
  const centeredCartLeft = (flight.viewportWidth - cartWidth) / 2;
  const centerShiftX = centeredCartLeft - parkedCartLeft;
  const leftExitShiftX = -parkedCartLeft - cartWidth - 40;
  const basketX = flight.viewportWidth / 2 - flight.width / 2;
  const cartTop = flight.viewportHeight - cartBottom - cartHeight;

  return (
    <div className={styles.stage} aria-hidden="true">
      <motion.div
        className={styles.rideArea}
        initial={{ y: "100%" }}
        animate={{ y: ["100%", "0%", "0%", "100%"] }}
        transition={{ duration: 2.8, times: [0, 0.18, 0.82, 1], ease: "easeInOut" }}
      />
      <motion.div
        className={styles.spookyCart}
        initial={{ x: cartWidth + 50, y: 0, rotate: 3 }}
        animate={{
          x: [cartWidth + 50, 0, centerShiftX, centerShiftX, leftExitShiftX],
          y: 0,
          rotate: [3, -2, 0, 0, -3],
        }}
        transition={{
          duration: 2.8,
          times: [0, 0.2, 0.43, 0.79, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        onAnimationComplete={onComplete}
      >
        <Image
          src="/cart-cutout.png"
          alt=""
          fill
          sizes="280px"
          className={styles.cartImage}
          priority
        />
      </motion.div>

      <motion.div
        className={styles.flyingProduct}
        initial={{
          left: flight.left,
          top: flight.top,
          width: flight.width,
          height: flight.height,
          rotate: 0,
          scale: 1,
          opacity: 1,
        }}
        animate={{
          left: [flight.left, flight.left - 12, basketX, basketX],
          top: [
            flight.top,
            Math.max(64, flight.top - 120),
            Math.max(42, cartTop - 86),
            cartTop + cartHeight * 0.47,
          ],
          rotate: [0, -8, 10, 22],
          scale: [1, 1.06, 0.5, 0.14],
          opacity: [1, 1, 1, 0],
        }}
        transition={{
          delay: 1.08,
          duration: 1.15,
          times: [0, 0.28, 0.7, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <Image src={flight.product.image} alt="" fill sizes={`${Math.round(flight.width)}px`} className={styles.flyingImage} />
        <span>{flight.product.title}</span>
      </motion.div>
    </div>
  );
}
