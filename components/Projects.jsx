"use client";

import styles from "../styles/Projects.module.css";
import { FaReact, FaMicrochip, FaPython } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      id: "01",
      tag: "AI Automation",
      title: "AI Customer Support Agent",
      description:
        "Intelligent customer support assistant handling interactions across multiple communication channels. Automates responses, routes customer queries intelligently, provides real-time AI-powered assistance, and improves customer experience through workflow automation.",
      technologies: [
        "Multi-channel Support",
        "Smart Routing",
        "Real-time AI",
        "Automation"
      ],
      icon: <FaReact />
    },
    {
      id: "02",
      tag: "NLP",
      title: "Hospitality Sentiment Agent",
      description:
        "AI-driven sentiment analysis platform built for the hospitality industry. Analyzes customer reviews, classifies emotional signals, and generates actionable insights to improve service quality and guest satisfaction.",
      technologies: [
        "Sentiment Analysis",
        "Review Classification",
        "Insight Dashboard",
        "Hospitality AI"
      ],
      icon: <FaMicrochip />
    },
    {
      id: "03",
      tag: "AgriTech + AI + IoT",
      title: "AgroLink AI",
      description:
        "Smart AI & IoT based farmer marketplace connecting farmers directly with consumers and dealers. Features AI-powered crop price prediction, fertilizer recommendation, multilingual voice assistance, IoT farm monitoring, order management and intelligent decision support.",
      technologies: [
        "React.js",
        "Tailwind CSS",
        "FastAPI",
        "Python",
        "MongoDB",
        "ESP32",
        "Machine Learning",
        "Web Speech API"
      ],
      icon: <FaPython />
    },
    {
      id: "04",
      tag: "AgriTech",
      title: "Smart Farm AI",
      description:
        "AI-powered smart agriculture platform assisting farmers with predictive analytics, intelligent crop recommendations, real-time monitoring and decision support to improve farm productivity and sustainability.",
      technologies: [
        "Predictive Analytics",
        "Farm Monitoring",
        "Decision Support",
        "AgriTech AI"
      ],
      icon: <FaReact />
    },
    {
      id: "05",
      tag: "IoT + Embedded Systems",
      title: "ElectroGuard",
      description:
        "IoT-based intelligent electricity monitoring system capable of detecting abnormal power consumption using adaptive baseline learning, real-time monitoring and anomaly detection through a smart dashboard.",
      technologies: [
        "ESP8266",
        "ACS712",
        "Flask",
        "Python",
        "HTML",
        "CSS",
        "JavaScript",
        "Chart.js"
      ],
      icon: <FaMicrochip />
    }
  ];

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>FEATURED WORK</p>
        <h2 className={styles.heading}>Projects That <span>Matter</span></h2>
      </div>

      <div className={styles.grid}>
        {projects.map((project) => (
          <div className={styles.card} key={project.id}>
            <div className={styles.topRow}>
              <div>
                <span className={styles.number}>{project.id}</span>
                <span className={styles.tag}>{project.tag}</span>
              </div>
              <div className={styles.icon}>→</div>
            </div>

            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className={styles.tech}>
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}