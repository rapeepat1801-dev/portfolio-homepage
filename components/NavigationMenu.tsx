"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { navigationItems } from "@/data/home";
import styles from "./NavigationMenu.module.css";

export function NavigationMenu() {
  const reduceMotion = useReducedMotion();
  return (
    <nav className={styles.navigationMenu} aria-label="เมนู Portfolio">
      {navigationItems.map(({ label, href, icon: Icon }, index) => (
        <motion.a key={label} href={href} className={`${styles.navPill} ${styles[`navPill${index + 1}`]} ${label === "Project" ? styles.featured : ""}`} whileHover={reduceMotion ? undefined : { scale: 1.025, x: 4, y: -2 }} transition={{ duration: .275 }}>
          <span className={styles.navLeading}><svg width="0" height="0" aria-hidden="true"><linearGradient id={`icon-gradient-${index}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ff4d9d"/><stop offset=".52" stopColor="#a855f7"/><stop offset="1" stopColor="#fb923c"/></linearGradient></svg>
          <Icon className={styles.navIcon} style={{ stroke: `url(#icon-gradient-${index})` }} strokeWidth={1.9} />
          <span>{label}</span></span>
          <ArrowUpRight className={styles.navArrow} strokeWidth={1.6} />
        </motion.a>
      ))}
    </nav>
  );
}
