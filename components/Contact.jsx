"use client";

import { useEffect, useRef } from "react";
import styles from "../styles/Contact.module.css";

export default function Contact() {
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
          { opacity: 0, y: 60 },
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
            { opacity: 0, y: 24, scale: 0.98 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.75,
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

  return (
    <section id="contact" ref={sectionRef} className={styles.contact}>
      <div className={styles.wrapper}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>CONTACT</p>
          <h2 className={styles.heading}>Let&apos;s Build Something Brilliant Together</h2>
          <p className={styles.description}>
            Whether it&apos;s AI, Full Stack Development, IoT or innovative software solutions, I&apos;m always excited to collaborate on meaningful projects.
          </p>
        </div>

        <div className={styles.cards}>
          <div ref={(el) => { cardsRef.current[0] = el; }} className={styles.card}>
            <h3>Sai Ashrith Kamatam</h3>
            <p>kamatamsaiashrith@gmail.com</p>
            <div className={styles.buttonRow}>
              <a className={styles.button} href="mailto:kamatamsaiashrith@gmail.com">📧 Email</a>
              <a className={styles.button} href="https://github.com/SaiAshrith11" target="_blank" rel="noreferrer">💻 GitHub</a>
              <a className={styles.button} href="https://www.linkedin.com/in/saiashrith-kamatam-2b94a9360/" target="_blank" rel="noreferrer">💼 LinkedIn</a>
              <a className={styles.button} href="/resume.pdf" download>📄 Download Resume</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
