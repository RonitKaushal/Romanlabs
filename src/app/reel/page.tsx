"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bookmark, Heart, Home, MessageCircle, Pause, Play, Plus, Search, Share2, User, Volume2, VolumeX, X } from "lucide-react";
import styles from "./reel.module.css";

const reels = [
  { id: "001", handle: "@romanlabs", title: "ACID SMILE", category: "STICKER TEST", image: "/products/art22.png", caption: "Corrosive faces, fluorescent mistakes, and a sticker sheet that refused to behave.", tags: "#stickers #acidgraphics #romanlabs", likes: "18.4K", comments: "342", saves: "2.1K", sound: "LAB LOOP 001 — CHEMICAL HUM" },
  { id: "002", handle: "@romanlabs.3d", title: "MINIATURE RIOT", category: "3D PROCESS", image: "/3d-miniatures.png", caption: "Bad sketch → strange little object → tiny physical troublemaker.", tags: "#3dprinting #characterdesign #prototype", likes: "24.8K", comments: "691", saves: "4.7K", sound: "RESIN PRINTER RHYTHM — ORIGINAL" },
  { id: "003", handle: "@romanlabs.ui", title: "NIGHT HUD", category: "INTERFACE", image: "/stream-overlay.png", caption: "Interface fragments for fictional machines and competitive screens.", tags: "#ui #gameart #huddesign", likes: "12.7K", comments: "188", saves: "3.2K", sound: "CRT SIGNAL LOSS — LAB EDIT" },
  { id: "004", handle: "@romanlabs.docs", title: "ANTI-BEIGE DECK", category: "DOCUMENT SYSTEM", image: "/branding-kit.png", caption: "Agency documents do not need to resemble corporate death.", tags: "#graphicdesign #documents #branding", likes: "31.2K", comments: "824", saves: "8.9K", sound: "PRINTER JAM / 128 BPM" },
  { id: "005", handle: "@romanlabs", title: "ANIME SIGNAL", category: "WALLPAPER DROP", image: "/anime-wallpaper-pack.png", caption: "Saturated visual noise prepared for every screen in the building.", tags: "#animeart #wallpaper #digitaldrop", likes: "42.5K", comments: "1.2K", saves: "11K", sound: "NEON HALLWAY — ORIGINAL" },
  { id: "006", handle: "@romanlabs.archive", title: "PASTE-UP DROP", category: "STUDIO DEBRIS", image: "/generated/roman-studio-archive.webp", caption: "Prints, sculptures, failed tests, and the useful debris left on the workbench.", tags: "#studio #process #physicalart", likes: "16.9K", comments: "277", saves: "2.8K", sound: "WORKBENCH FIELD RECORDING" },
];

export default function ReelPage() {
  const feedRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState(reels[0].id);
  const [feed, setFeed] = useState<"following" | "for-you">("for-you");
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [commentsFor, setCommentsFor] = useState<string | null>(null);

  useEffect(() => {
    const root = feedRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId((visible.target as HTMLElement).dataset.reel ?? reels[0].id);
      },
      { root, threshold: 0.7 }
    );
    root.querySelectorAll("[data-reel]").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const toggleSet = (setter: React.Dispatch<React.SetStateAction<Set<string>>>, id: string) => {
    setter((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const share = async () => {
    if (navigator.share) await navigator.share({ title: "Roman Labs Reel", url: window.location.href });
    else await navigator.clipboard?.writeText(window.location.href);
  };

  return (
    <main className={styles.page}>
      <header className={styles.feedHeader}>
        <button type="button" className={styles.search}><Search size={18} /><span>SEARCH SIGNALS</span></button>
        <div className={styles.tabs}>
          <button type="button" className={feed === "following" ? styles.activeTab : ""} onClick={() => setFeed("following")}>Following</button>
          <button type="button" className={feed === "for-you" ? styles.activeTab : ""} onClick={() => setFeed("for-you")}>For You</button>
        </div>
        <span className={styles.liveStatus}><i /> LAB LIVE</span>
      </header>

      <section className={styles.feed} ref={feedRef} aria-label={`${feed === "for-you" ? "For You" : "Following"} reel feed`}>
        {reels.map((reel, index) => {
          const isActive = activeId === reel.id;
          const isLiked = liked.has(reel.id);
          const isSaved = saved.has(reel.id);
          return (
            <article className={styles.reel} data-reel={reel.id} key={reel.id}>
              <div className={styles.ambient} style={{ backgroundImage: `url("${reel.image}")` }} />
              <div className={styles.frame}>
                <Image
                  src={reel.image}
                  alt={`${reel.title} reel`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 700px) 100vw, 520px"
                  className={`${styles.media} ${isActive && playing ? styles.mediaPlaying : ""}`}
                />
                <div className={styles.scanlines} />
                <button type="button" className={styles.playToggle} onClick={() => setPlaying((current) => !current)} aria-label={playing ? "Pause reel" : "Play reel"}>
                  {playing ? <Pause size={22} /> : <Play size={25} fill="currentColor" />}
                </button>

                <div className={styles.postMeta}>
                  <div className={styles.creatorRow}>
                    <strong>{reel.handle}</strong>
                    <button type="button">FOLLOW</button>
                  </div>
                  <h1>{reel.title}</h1>
                  <p>{reel.caption}</p>
                  <span className={styles.tags}>{reel.tags}</span>
                  <div className={styles.sound}><Volume2 size={14} /><span>{reel.sound}</span></div>
                </div>

                <div className={styles.progress}><i className={isActive && playing ? styles.progressActive : ""} /></div>
              </div>

              <aside className={styles.actions} aria-label={`Actions for ${reel.title}`}>
                <button type="button" className={styles.avatar} aria-label={`View ${reel.handle}`}>
                  <span>RL</span><i><Plus size={13} /></i>
                </button>
                <button type="button" className={isLiked ? styles.selectedAction : ""} onClick={() => toggleSet(setLiked, reel.id)} aria-pressed={isLiked}><Heart size={25} fill={isLiked ? "currentColor" : "none"} /><span>{reel.likes}</span></button>
                <button type="button" onClick={() => setCommentsFor(reel.id)}><MessageCircle size={25} /><span>{reel.comments}</span></button>
                <button type="button" className={isSaved ? styles.selectedAction : ""} onClick={() => toggleSet(setSaved, reel.id)} aria-pressed={isSaved}><Bookmark size={24} fill={isSaved ? "currentColor" : "none"} /><span>{reel.saves}</span></button>
                <button type="button" onClick={share}><Share2 size={24} /><span>SHARE</span></button>
                <button type="button" onClick={() => setMuted((current) => !current)} aria-label={muted ? "Unmute" : "Mute"}>{muted ? <VolumeX size={24} /> : <Volume2 size={24} />}<span>{muted ? "MUTED" : "LIVE"}</span></button>
                <span className={styles.disc}><i>RL</i></span>
              </aside>
            </article>
          );
        })}
      </section>

      <nav className={styles.mobileDock} aria-label="Reel navigation">
        <Link href="/"><Home size={21} /><span>HOME</span></Link>
        <button type="button"><Search size={21} /><span>DISCOVER</span></button>
        <Link href="/contact" className={styles.create}><Plus size={24} /></Link>
        <Link href="/blogs"><MessageCircle size={21} /><span>NOTES</span></Link>
        <Link href="/about"><User size={21} /><span>PROFILE</span></Link>
      </nav>

      <div className={`${styles.comments} ${commentsFor ? styles.commentsOpen : ""}`} role="dialog" aria-modal="true" aria-label="Comments">
        <div className={styles.commentsHeader}><span>COMMENTS / {commentsFor ?? "---"}</span><button type="button" onClick={() => setCommentsFor(null)} aria-label="Close comments"><X size={20} /></button></div>
        <div className={styles.commentList}>
          {[
            ["@visualcontaminant", "The tube-light reflection is doing dangerous things to my brain."],
            ["@grid_error", "Need the process breakdown immediately."],
            ["@object.department", "This belongs on a wall and also inside a strange machine."],
          ].map(([name, text], commentIndex) => (
            <article key={name}><span>{String(commentIndex + 1).padStart(2, "0")}</span><div><strong>{name}</strong><p>{text}</p><small>REPLY · {8 + commentIndex * 13} LIKES</small></div></article>
          ))}
        </div>
        <form onSubmit={(event) => event.preventDefault()}><input aria-label="Add comment" placeholder="ADD TO THE REACTION..." /><button type="submit">POST</button></form>
      </div>
      {commentsFor && <button type="button" className={styles.commentBackdrop} onClick={() => setCommentsFor(null)} aria-label="Close comments" />}
    </main>
  );
}
