"use client";

import { motion } from "framer-motion";
import styles from "./ProductGrid.module.css";
import React, { useRef, useState, useMemo } from "react";
import Image from "next/image";
import { PRODUCTS_DATA, Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

function ProductCard({ product }: { product: Product }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const { addToCart, setSelectedProduct } = useCart();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateXValue = ((y - centerY) / centerY) * -12; // Max 12 deg for elegance
    const rotateYValue = ((x - centerX) / centerX) * 12;
    
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      className={styles.card}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={() => setSelectedProduct(product)}
    >
      <div className={styles.imageContainer}>
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={styles.image}
        />
        <div className={styles.categoryLabel}>{product.category}</div>
        <div className={styles.overlayHover}>
          <span>View Details →</span>
        </div>
      </div>
      <div className={styles.cardInfo}>
        <div className={styles.detailsText}>
          <h3>{product.title}</h3>
          <span className={styles.price}>{product.price}</span>
        </div>
        <button
          className={styles.quickAddBtn}
          onClick={(e) => {
            e.stopPropagation(); // Avoid opening the detail modal
            addToCart(product);
          }}
          aria-label={`Add ${product.title} to cart`}
        >
          +
        </button>
      </div>
    </motion.div>
  );
}

export default function ProductGrid() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Digital Art", "3D Assets", "Stickers", "UI Resources"];

  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                            p.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className={styles.container}>
      {/* Controls: Search and Filters */}
      <div className={styles.controls}>
        <div className={styles.searchWrapper}>
          <input
            type="text"
            placeholder="Search experiments..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />
          <span className={styles.searchIcon}>🔍</span>
        </div>

        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${activeCategory === cat ? styles.activeFilter : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.resultsMeta}>
        Showing {filteredProducts.length} experiments
      </div>

      {/* Grid */}
      {filteredProducts.length === 0 ? (
        <div className={styles.noResults}>
          <p>No experiments match your search criteria.</p>
          <button
            className={styles.clearBtn}
            onClick={() => {
              setSearch("");
              setActiveCategory("All");
            }}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
