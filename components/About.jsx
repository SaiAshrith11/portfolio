"use client";

import styles from "../styles/About.module.css";
import { FaLaptopCode, FaBrain, FaMicrochip, FaArrowRight } from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>

        <div className={styles.left}>
          <p className={styles.eyebrow}>ABOUT ME</p>

          <h2 className={styles.heading}>
            Building Intelligent
            <br />
            <span>Digital Experiences.</span>
          </h2>

          <p className={styles.description}>
            I'm <strong>Sai Ashrith Kamatam</strong>, a Computer Science
            Engineering student specializing in Artificial Intelligence and
            Machine Learning. I enjoy combining AI, IoT and modern web
            technologies to build impactful real-world applications.
          </p>

          <p className={styles.description}>
            My passion lies in developing scalable software that solves
            meaningful problems. From AI-powered agriculture platforms to IoT
            monitoring systems and computer vision applications, I continuously
            explore innovative technologies while creating clean and engaging
            user experiences.
          </p>

          <a href="#projects" className={styles.button}>
            View Projects
            <FaArrowRight />
          </a>
        </div>

        <div className={styles.right}>

          <div className={styles.statCard}>
            <h3>3+</h3>
            <p>Major Projects</p>
          </div>

          <div className={styles.statCard}>
            <h3>3+</h3>
            <p>Hackathons</p>
          </div>

          <div className={styles.statCard}>
            <h3>2027</h3>
            <p>Expected Graduation</p>
          </div>

          <div className={styles.statCard}>
            <h3>7.38</h3>
            <p>Current CGPA</p>
          </div>

          <div className={styles.skillCard}>
            <FaLaptopCode />
            <div>
              <h4>Full Stack Development</h4>
              <p>React • Next.js • Flask • FastAPI</p>
            </div>
          </div>

          <div className={styles.skillCard}>
            <FaBrain />
            <div>
              <h4>Artificial Intelligence</h4>
              <p>Machine Learning • NLP • Computer Vision</p>
            </div>
          </div>

          <div className={styles.skillCard}>
            <FaMicrochip />
            <div>
              <h4>IoT Development</h4>
              <p>ESP32 • ESP8266 • Sensors • Automation</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}