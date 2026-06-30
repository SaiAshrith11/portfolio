"use client";

import { useEffect, useRef } from "react";
import styles from "../styles/Achievements.module.css";

export default function Achievements() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    let ctx;

    async function runAnimation() {
      const { gsap, ScrollTrigger } = await import("gsap");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        gsap.fromTo(
          sectionRef.current,
          { opacity: 0, y: 60, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.05,
            ease: "power3.out",
            scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true }
          }
        );

        gsap.utils.toArray(cardsRef.current).forEach((card, index) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 36 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: index * 0.12,
              ease: "power3.out",
              scrollTrigger: { trigger: card, start: "top 90%", once: true }
            }
          );
        });
      }, sectionRef);
    }

    runAnimation();
    return () => ctx?.revert();
  }, []);

  const achievements = [
    "Participated in Hack Strom Hackathon at KITS Warangal, collaborating with a team to design and develop innovative solutions under strict time constraints.",
    "Participated in a Hackathon at MVSR Engineering College, gaining hands-on experience in real-world problem-solving and project development.",
    "Shortlisted among 1200+ participants in a National-Level AI Hackathon held in Hyderabad, showcasing strong analytical and AI-based problem-solving skills.",
    "Actively participated in various technical events, coding competitions and innovation challenges, strengthening technical expertise and collaborative skills."
  ];

  return (
    <section id="achievements" ref={sectionRef} className={styles.achievements}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>ACHIEVEMENTS</p>
        <h2 className={styles.heading}>Achievements that <span>shape</span> the journey.</h2>
      </div>

      <div className={styles.timeline}>
        {achievements.map((item, index) => (
          <article
            key={item}
            ref={(el) => {
              cardsRef.current[index] = el;
            }}
            className={styles.card}
          >
            <span className={styles.dot} />
            <p>{item}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
