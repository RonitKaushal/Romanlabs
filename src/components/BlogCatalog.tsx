"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import homeStyles from "@/app/products/products.module.css";
import styles from "@/app/blogs/blogs.module.css";
import { useTheme } from "@/context/ThemeContext";
import { BLOG_POSTS } from "@/data/blogs";

export default function BlogCatalog() {
  const postsPerPage = 5;
  const { isDark, toggleTheme } = useTheme();
  const [currentPage, setCurrentPage] = useState(1);
  const pageCount = Math.ceil(BLOG_POSTS.length / postsPerPage);
  const visiblePosts = BLOG_POSTS.slice((currentPage - 1) * postsPerPage, currentPage * postsPerPage);

  const changePage = (page: number) => {
    setCurrentPage(page);
    document.querySelector(`.${homeStyles.header}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className={homeStyles.container}>
      <button
        type="button"
        className={homeStyles.pullCableWrapper}
        onClick={toggleTheme}
        aria-label="Pull cable to change laboratory lighting"
        aria-pressed={isDark}
      >
        <span className={homeStyles.switchImageWrap}>
          <Image
            src="/switch-off.png"
            alt=""
            fill
            sizes="126px"
            className={`${homeStyles.switchImage} ${!isDark ? homeStyles.switchVisible : ""}`}
          />
          <Image
            src="/switch-on.png"
            alt=""
            fill
            sizes="126px"
            className={`${homeStyles.switchImage} ${homeStyles.switchOn} ${isDark ? homeStyles.switchVisible : ""}`}
          />
        </span>
      </button>

      <header className={homeStyles.header}>
        <div className={homeStyles.bannerWrapper}>
          <div className={homeStyles.headerContent}>
            <div className={homeStyles.labLabel}>[ WRITTEN ARCHIVE ]</div>
            <h1 className={homeStyles.pageTitle}>Lab Notes</h1>
            <p className={homeStyles.pageDesc}>
              Process notes, failed experiments, useful systems, and lessons learned the hard way.
            </p>
          </div>
        </div>
        <div className={styles.blogCount}>
          {BLOG_POSTS.length.toString().padStart(2, "0")} WRITTEN ARTIFACTS
        </div>
      </header>

      <section className={homeStyles.shelvesWrapper} aria-label="Blog archive">
        <div className={homeStyles.shelfRow}>
          <div className={homeStyles.shelfGrid}>
            {visiblePosts.map((post) => (
              <Link
                key={post.id}
                href={`/blogs/${post.id}`}
                className={homeStyles.productSlot}
                aria-label={`Open ${post.title}`}
              >
                <div className={`${homeStyles.tubeLight} ${isDark ? homeStyles.tubeLightOn : homeStyles.tubeLightOff}`}>
                  <div className={homeStyles.tubeBracketLeft} />
                  <div className={homeStyles.tubeBody}>
                    <div className={homeStyles.tubeDiffuser} />
                  </div>
                  <div className={homeStyles.tubeBracketRight} />
                </div>
                <div className={`${homeStyles.lightCone} ${isDark ? homeStyles.lightConeOn : homeStyles.lightConeOff}`} />

                <div className={homeStyles.coverWrapper}>
                  <article className={`${homeStyles.coverImageContainer} ${styles.blogCover}`}>
                    <div className={styles.blogArt} style={{ backgroundImage: `url("${post.image}")` }} />
                    <div className={styles.blogVeil} />
                    <span className={styles.category}>{post.category}</span>
                    <h2>{post.title}</h2>
                    <div className={styles.blogMeta}><span>ENTRY / {post.id}</span><span>READ ↗</span></div>
                  </article>
                </div>
              </Link>
            ))}

            {visiblePosts.length < 5 &&
              Array.from({ length: 5 - visiblePosts.length }).map((_, index) => (
                <div key={`empty-${index}`} className={homeStyles.emptySlot}>
                  <div className={`${homeStyles.tubeLight} ${homeStyles.tubeLightOff}`}>
                    <div className={homeStyles.tubeBracketLeft} />
                    <div className={homeStyles.tubeBody}>
                      <div className={homeStyles.tubeDiffuser} />
                    </div>
                    <div className={homeStyles.tubeBracketRight} />
                  </div>
                </div>
              ))}
          </div>

          <div className={homeStyles.glassShelfPlate}>
            <div className={homeStyles.shelfGlassLayer} />
          </div>
        </div>
      </section>

      <nav className={homeStyles.pagination} aria-label="Blog pagination">
        <button type="button" onClick={() => changePage(currentPage - 1)} disabled={currentPage === 1}>
          ← PREV
        </button>
        <div>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
            <button
              type="button"
              key={page}
              className={currentPage === page ? homeStyles.currentPage : ""}
              onClick={() => changePage(page)}
              aria-current={currentPage === page ? "page" : undefined}
            >
              {page.toString().padStart(2, "0")}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => changePage(currentPage + 1)} disabled={currentPage === pageCount}>
          NEXT →
        </button>
      </nav>
    </main>
  );
}
