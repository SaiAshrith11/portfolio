'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import styles from '../styles/VideoIntro.module.css';

const CinematicLayer = dynamic(() => import('./CinematicLayer'), { ssr: false });

export default function VideoIntro({ nextSectionId = 'about' }) {
  const videoRef      = useRef(null);
  const bgVideoRef    = useRef(null);
  const heroRef       = useRef(null);
  const contentRef    = useRef(null);
  const taglineRef    = useRef(null);
  const nameTopRef    = useRef(null);
  const nameBotRef    = useRef(null);
  const roleRef       = useRef(null);
  const ctaRef        = useRef(null);
  const badgeRef      = useRef(null);
  const controlsRef   = useRef(null);
  const scrollRef     = useRef(null);

  const [isMuted,   setIsMuted]   = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showBadge, setShowBadge] = useState(true);
  const [videoReady, setVideoReady] = useState(false);

  // Auto-hide sound badge
  useEffect(() => {
    const t = setTimeout(() => setShowBadge(false), 4500);
    return () => clearTimeout(t);
  }, []);

  // GSAP entrance animations
  useEffect(() => {
    let gsap, ctx;

    async function runAnimations() {
      const { gsap: g } = await import('gsap');
      gsap = g;

      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        // Hero fade in
        tl.fromTo(heroRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 1.2 }
        );

        // Tagline
        tl.fromTo(taglineRef.current,
          { opacity: 0, y: 20, letterSpacing: '0.4em' },
          { opacity: 1, y: 0,  letterSpacing: '0.25em', duration: 1.0 },
          '-=0.4'
        );

        // Name lines — stagger in from below with clip
        tl.fromTo(nameTopRef.current,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1.1 },
          '-=0.5'
        );
        tl.fromTo(nameBotRef.current,
          { opacity: 0, y: 80 },
          { opacity: 1, y: 0, duration: 1.1 },
          '-=0.85'
        );

        // Role subtitle
        tl.fromTo(roleRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9 },
          '-=0.5'
        );

        // CTA buttons
        tl.fromTo(ctaRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.4'
        );

        // Controls
        tl.fromTo(controlsRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.7 },
          '-=0.4'
        );

        // Scroll indicator
        tl.fromTo(scrollRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.3'
        );
      });
    }

    runAnimations();
    return () => ctx?.revert();
  }, []);

  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    const b = bgVideoRef.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = next;
    if (b) b.muted = next;
    setIsMuted(next);
    setShowBadge(false);
  }, []);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      bgVideoRef.current?.play();
      setIsPlaying(true);
    } else {
      v.pause();
      bgVideoRef.current?.pause();
      setIsPlaying(false);
    }
  }, []);

  const scrollToNext = useCallback(() => {
    const el = document.getElementById(nextSectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
    }
  }, [nextSectionId]);

  return (
    <section id="home" ref={heroRef} className={styles.hero} style={{ opacity: 0 }}>

      {/* ── Ambient blurred background video ── */}
      <div className={styles.bgVideoWrap}>
        <video
          ref={bgVideoRef}
          className={styles.bgVideo}
          src="/hero.mp4"
          autoPlay
          muted
          playsInline
          onCanPlay={() => setVideoReady(true)}
        />
      </div>

      {/* ── Cinematic gradient overlays ── */}
      <div className={styles.gradientTop}    aria-hidden />
      <div className={styles.gradientBottom} aria-hidden />
      <div className={styles.gradientLeft}   aria-hidden />
      <div className={styles.vignette}       aria-hidden />

      {/* ── Main foreground video ── */}
      <div className={styles.fgVideoWrap}>
        <video
          ref={videoRef}
          className={styles.fgVideo}
          src="/hero.mp4"
          autoPlay
          muted
          playsInline
        />
        {/* subtle inner shadow to blend edges */}
        <div className={styles.fgEdgeFade} aria-hidden />
      </div>

      {/* ── Three.js bokeh layer ── */}
      <CinematicLayer />

      {/* ── Text overlay content ── */}
      <div ref={contentRef} className={styles.content}>
        <p ref={taglineRef} className={styles.tagline}>
          Full‑Stack Engineer &amp; Creative Developer
        </p>

        <h1 className={styles.nameBlock}>
          <span ref={nameTopRef} className={styles.nameTop}>Sai</span>
          <span ref={nameBotRef} className={styles.nameBot}>Ashrith</span>
        </h1>

        <p ref={roleRef} className={styles.role}>
          Crafting immersive digital experiences with code, motion &amp; intention.
          <br />
          <span className={styles.roleAccent}>React · Next.js · Three.js · Motion Design</span>
        </p>

        <div ref={ctaRef} className={styles.ctaRow}>
          <a href="#about" className={styles.ctaPrimary}>View Work</a>
          <a href="#contact" className={styles.ctaGhost}>Get in Touch</a>
        </div>
      </div>

      {/* ── Sound badge ── */}
      <div
        className={`${styles.soundBadge} ${showBadge ? styles.soundBadgeVisible : styles.soundBadgeHidden}`}
        onClick={toggleMute}
        role="button"
        tabIndex={0}
        aria-label="Tap for sound"
      >
        <span className={styles.soundPulse} />
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
          {isMuted
            ? <line x1="23" y1="9" x2="17" y2="15"/>//<line x1="17" y1="9" x2="23" y2="15"/>
            : <><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></>
          }
        </svg>
        <span>Tap for sound</span>
      </div>

      {/* ── Glassmorphism video controls ── */}
      <div ref={controlsRef} className={styles.controls} style={{ opacity: 0 }}>
        <button
          className={styles.ctrlBtn}
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying
            ? <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
            : <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          }
        </button>
        <button
          className={styles.ctrlBtn}
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted
            ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>
            : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          }
        </button>
      </div>

      {/* ── Scroll indicator ── */}
      <button
        ref={scrollRef}
        className={styles.scrollIndicator}
        onClick={scrollToNext}
        aria-label="Scroll to next section"
        style={{ opacity: 0 }}
      >
        <span className={styles.scrollLabel}>Scroll</span>
        <span className={styles.scrollLine}>
          <span className={styles.scrollPulse} />
        </span>
      </button>
    </section>
  );
}
