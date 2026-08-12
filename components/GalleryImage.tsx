"use client";

import { motion, useReducedMotion } from "framer-motion";
import styles from "./GalleryImage.module.css";

type Props = { src: string; alt: string; className: string };

export function GalleryImage({ src, alt, className }: Props) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      role="img"
      aria-label={alt}
      className={`${styles.galleryImage} ${styles[className]}`}
      style={{ backgroundImage: `linear-gradient(145deg, rgba(93,47,86,.18), rgba(8,8,10,.1)), url(${src})` }}
      whileHover={reduceMotion ? undefined : { scale: 1.055, y: -4, filter: "brightness(.9)", zIndex: 5 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    />
  );
}
