import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/blogs";
import styles from "./blog-detail.module.css";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ id: post.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const post = BLOG_POSTS.find((entry) => entry.id === id);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function BlogDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = BLOG_POSTS.find((entry) => entry.id === id);
  if (!post) notFound();

  return (
    <main className={`catalogPage lineLayout ${styles.page}`}>
      <header className={styles.hero}>
        <div className={styles.heroMeta}>
          <span>FIELD NOTE / {post.id}</span>
          <span>{post.category}</span>
          <span>{post.date} / {post.readTime}</span>
        </div>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <span className="glassBadge">[ ROMAN LABS WRITTEN ARCHIVE ]</span>
            <h1>{post.title}</h1>
            <p>{post.excerpt}</p>
          </div>
          <div className={styles.specimen}>
            <Image src={post.image} alt="" fill sizes="(max-width: 900px) 100vw, 42vw" className={styles.specimenImage} priority />
            <span>VISUAL SPECIMEN / {post.id}</span>
          </div>
        </div>
      </header>

      <div className={styles.bodyGrid}>
        <aside className={styles.indexPanel}>
          <div><span>DOCUMENT STATUS</span><strong>OPEN / STABLE</strong></div>
          <div><span>READ TIME</span><strong>{post.readTime}</strong></div>
          <div><span>CONTAMINATION</span><strong>CHARACTER / HIGH</strong></div>
          <Link href="/blogs">← RETURN TO ARCHIVE</Link>
        </aside>

        <article className={styles.article}>
          <p className={styles.lead}>{post.excerpt}</p>
          {post.sections.map((section, index) => (
            <section key={section.heading}>
              <span>0{index + 1} / OBSERVATION</span>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </article>
      </div>

      <section className={styles.next}>
        <div><span>END OF FILE / {post.id}</span><h2>KEEP DIGGING THROUGH THE ARCHIVE.</h2></div>
        <Link href="/blogs">VIEW ALL NOTES ↗</Link>
      </section>
    </main>
  );
}
