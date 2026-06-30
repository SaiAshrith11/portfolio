"use client";

import styles from "../styles/Skills.module.css";
import {
  FaPython,
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaDatabase,
  FaBrain,
  FaMicrochip,
  FaCode
} from "react-icons/fa";

import {
  SiJavascript,
  SiNextdotjs,
  SiFastapi,
  SiFlask,
  SiTensorflow,
  SiPytorch,
  SiOpencv,
  SiMongodb
} from "react-icons/si";

export default function Skills() {
  return (
    <section id="skills" className={styles.skills}>

      <div className={styles.header}>
        <p className={styles.eyebrow}>MY TECH STACK</p>

        <h2 className={styles.heading}>
          Technologies I
          <br />
          <span>Work With.</span>
        </h2>

        <p className={styles.subtitle}>
          I build modern AI-powered web applications, IoT systems,
          and scalable software using the latest technologies.
        </p>
      </div>

      <div className={styles.grid}>

        {/* Programming */}

        <div className={styles.card}>
          <FaCode className={styles.icon}/>
          <h3>Programming</h3>

          <div className={styles.tags}>
            <span><FaPython/> Python</span>
            <span><FaJava/> Java</span>
            <span>C</span>
            <span><SiJavascript/> JavaScript</span>
          </div>
        </div>

        {/* Frontend */}

        <div className={styles.card}>
          <FaReact className={styles.icon}/>
          <h3>Frontend</h3>

          <div className={styles.tags}>
            <span><FaReact/> React</span>
            <span><SiNextdotjs/> Next.js</span>
            <span><FaHtml5/> HTML</span>
            <span><FaCss3Alt/> CSS</span>
          </div>
        </div>

        {/* Backend */}

        <div className={styles.card}>
          <FaDatabase className={styles.icon}/>
          <h3>Backend</h3>

          <div className={styles.tags}>
            <span><SiFastapi/> FastAPI</span>
            <span><SiFlask/> Flask</span>
            <span><SiMongodb/> MongoDB</span>
          </div>
        </div>

        {/* AI */}

        <div className={styles.card}>
          <FaBrain className={styles.icon}/>
          <h3>AI & Machine Learning</h3>

          <div className={styles.tags}>
            <span><SiTensorflow/> TensorFlow</span>
            <span><SiPytorch/> PyTorch</span>
            <span><SiOpencv/> OpenCV</span>
            <span>Computer Vision</span>
            <span>NLP</span>
          </div>
        </div>

        {/* IoT */}

        <div className={styles.card}>
          <FaMicrochip className={styles.icon}/>
          <h3>IoT</h3>

          <div className={styles.tags}>
            <span>ESP32</span>
            <span>ESP8266</span>
            <span>ACS712</span>
            <span>Sensors</span>
          </div>
        </div>

        {/* Tools */}

        <div className={styles.card}>
          <FaGithub className={styles.icon}/>
          <h3>Tools</h3>

          <div className={styles.tags}>
            <span><FaGitAlt/> Git</span>
            <span><FaGithub/> GitHub</span>
            <span>VS Code</span>
            <span><FaFigma/> Figma</span>
          </div>
        </div>

      </div>

    </section>
  );
}