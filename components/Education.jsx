"use client";

import { useEffect, useRef } from "react";
import styles from "../styles/Education.module.css";

export default function Education() {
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
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true }
          }
        );

        gsap.utils.toArray(cardsRef.current).forEach((card, index) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 28, scale: 0.98 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              delay: index * 0.1,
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

  const education = [
    {
      label: "Institution",
      value: "Jyothishmathi Institute of Technology and Science"
    },
    {
      label: "Degree",
      value: "Bachelor of Technology"
    },
    {
      label: "Branch",
      value: "Computer Science Engineering"
    },
    {
      label: "Specialization",
      value: "Artificial Intelligence and Machine Learning"
    },
    {
      label: "Duration",
      value: "2023 – 2027"
    }
  ];

  return (
    <section id="education" ref={sectionRef} className={styles.education}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>EDUCATION</p>
        <h2 className={styles.heading}>Education</h2>
      </div>

      <div className={styles.grid}>
        {education.map((item, index) => (
          <div
            key={item.label}
            ref={(el) => {
              cardsRef.current[index] = el;
            }}
            className={styles.card}
          >
            <p className={styles.label}>{item.label}</p>
            <h3>{item.value}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
