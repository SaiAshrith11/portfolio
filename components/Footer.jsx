import styles from "../styles/Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footerSection}>
      <div className={styles.footerInner}>
        <div>
          <p className={styles.footerTitle}>Sai Ashrith Kamatam</p>
          <p className={styles.footerCopy}>AI Engineer • Full Stack Developer • IoT Enthusiast</p>
        </div>

        <p className={styles.footerCopy}>Built using Next.js • React • GSAP • Three.js</p>
        <p className={styles.footerNote}>© 2026 Sai Ashrith. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
