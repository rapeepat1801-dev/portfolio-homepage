"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail } from "lucide-react";
import { TypingText } from "./TypingText";
import styles from "./ProfileSection.module.css";

export function ProfileSection() {
  const reduceMotion = useReducedMotion();
  return (
    <div className={styles.profileSection} id="profile">
      <p className={styles.eyebrow}>สวัสดีครับ</p>
      <div className={styles.avatarRing}>
        <div className={styles.avatar} role="img" aria-label="รูปโปรไฟล์ของระพีพัฒน์" />
      </div>
      <h1>Rapeepat Rueangyot</h1>
      <p className={styles.thaiName}>ระพีพัฒน์ เรืองยศ</p>
      <TypingText text="IT Support / Network / Hardware / Web Design" />
      <div className={styles.profileActions}>
        {[{ label: "View Portfolio", href: "#project", type: "primary" }, { label: "Contact", href: "mailto:your@email.com", type: "secondary" }].map((item) => (
          <motion.a key={item.label} href={item.href} className={`${styles.gradientButton} ${styles[item.type]}`} whileHover={reduceMotion ? undefined : { scale: item.type === "primary" ? 1.04 : 1.025, y: item.type === "primary" ? -3 : -2 }} whileTap={{ scale: .98 }}>
            <span>{item.type === "secondary" && <Mail aria-hidden="true" />}{item.label}</span>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
