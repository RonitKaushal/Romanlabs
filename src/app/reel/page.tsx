"use client";

import React, { useState, useEffect } from "react";
import styles from "./reel.module.css";
import { motion } from "framer-motion";
import CartDrawer from "@/components/CartDrawer";
import ProductDetailModal from "@/components/ProductDetailModal";

export default function ReelPage() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [activeTrack, setActiveTrack] = useState("Exp-041: Chrome Torus (3D Fluid Simulation)");

  const tracks = [
    "Exp-041: Chrome Torus (3D Fluid Simulation)",
    "Exp-027: Brutalist UI Dashboard (Interactive Prototyping)",
    "Exp-009: Obsidian Shelves (Environmental Rendering)",
    "Exp-033: Sticker Wall (Framer Motion Physics Mock)",
  ];

  // Simulating time progression
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= 100) {
            return 0; // Loop back
          }
          return prev + 0.5;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);

  // Format progression to clock timer
  const formatTime = (percentage: number) => {
    const totalSeconds = 120; // 2 min reel
    const currentSeconds = Math.floor((percentage / 100) * totalSeconds);
    const mins = Math.floor(currentSeconds / 60);
    const secs = currentSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <main className={styles.container}>
      {/* Overlays */}
      <CartDrawer />
      <ProductDetailModal />

      {/* Header */}
      <header className={styles.header}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={styles.headerContent}
        >
          <div className={styles.labLabel}>[ LABORATORY RENDER ENGINE · REEL ]</div>
          <h1 className={styles.pageTitle}>Lab Showreel</h1>
          <p className={styles.pageDesc}>
            A compiled visualization showcasing our 3D asset rendering tests, spatial design systems, and responsive user interface experiments.
          </p>
        </motion.div>
      </header>

      {/* Interactive Showcase Player */}
      <section className={styles.playerSection}>
        <div className={styles.playerContainer}>
          {/* Main Visual Screen */}
          <div className={styles.videoScreen}>
            {/* Visual Canvas Simulator */}
            <div className={styles.canvasSimulator}>
              {/* Rotating Wireframe Ring */}
              <motion.div
                className={styles.wireframeRing}
                animate={
                  isPlaying
                    ? { rotate: 360, scale: [1, 1.05, 1] }
                    : { rotate: 0 }
                }
                transition={{
                  rotate: { repeat: Infinity, duration: 10, ease: "linear" },
                  scale: { repeat: Infinity, duration: 4, ease: "easeInOut" },
                }}
              />
              <motion.div
                className={styles.wireframeCore}
                animate={
                  isPlaying
                    ? { rotate: -360 }
                    : { rotate: 0 }
                }
                transition={{
                  repeat: Infinity,
                  duration: 6,
                  ease: "linear",
                }}
              />

              {/* Status Tags */}
              <div className={styles.statusTags}>
                <span className={styles.redDot}>● LIVE</span>
                <span>4K RENDER STREAM</span>
                <span>60 FPS</span>
              </div>

              {/* Center Track Indicator */}
              <div className={styles.trackIndicator}>
                <span className={styles.trackLabel}>ACTIVE GRAPHIC CORE</span>
                <strong className={styles.trackTitle}>{activeTrack}</strong>
              </div>
            </div>

            {/* Custom Control Overlay */}
            <div className={styles.controlBar}>
              {/* Progress Slider */}
              <div className={styles.sliderContainer}>
                <div
                  className={styles.progressBar}
                  style={{ width: `${currentTime}%` }}
                />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={currentTime}
                  onChange={(e) => setCurrentTime(parseFloat(e.target.value))}
                  className={styles.timeScrubber}
                />
              </div>

              {/* Bottom Row Controls */}
              <div className={styles.bottomControls}>
                <div className={styles.leftGroup}>
                  {/* Play Button */}
                  <button onClick={togglePlay} className={styles.controlBtn} aria-label={isPlaying ? "Pause" : "Play"}>
                    {isPlaying ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                    )}
                  </button>

                  {/* Time Indicator */}
                  <span className={styles.timeDisplay}>
                    {formatTime(currentTime)} / 2:00
                  </span>
                </div>

                <div className={styles.rightGroup}>
                  {/* Mute Button */}
                  <button onClick={toggleMute} className={styles.controlBtn} aria-label={isMuted ? "Unmute" : "Mute"}>
                    {isMuted || volume === 0 ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="1" y1="1" x2="23" y2="23"></line><path d="M9 9v6a3 3 0 0 0 3 3h1.586l4.707 4.707A1 1 0 0 0 20 22V4a1 1 0 0 0-1.707-.707L13.586 8H12a3 3 0 0 0-3 1z"></path></svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
                    )}
                  </button>

                  {/* Volume Slider */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={isMuted ? 0 : volume}
                    onChange={(e) => {
                      setVolume(parseInt(e.target.value));
                      if (isMuted) setIsMuted(false);
                    }}
                    className={styles.volumeScrubber}
                  />

                  {/* Fullscreen indicator */}
                  <button className={styles.controlBtn} aria-label="Fullscreen">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Track Selector Section */}
      <section className={styles.playlistSection}>
        <h3 className={styles.playlistTitle}>Select Segment Sequence</h3>
        <div className={styles.playlistGrid}>
          {tracks.map((track, idx) => (
            <button
              key={idx}
              className={`${styles.playlistItem} ${activeTrack === track ? styles.activeTrackItem : ""}`}
              onClick={() => {
                setActiveTrack(track);
                setCurrentTime(0);
              }}
            >
              <span className={styles.trackIndex}>LOG-{idx.toString().padStart(2, "0")}</span>
              <strong className={styles.trackName}>{track}</strong>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
