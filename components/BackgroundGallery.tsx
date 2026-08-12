"use client";

import { motion, useReducedMotion } from "framer-motion";
import { galleryImages } from "@/data/home";
import { GalleryImage } from "./GalleryImage";
import styles from "./BackgroundGallery.module.css";

export function BackgroundGallery() {
  const reduceMotion = useReducedMotion();
  return (
    <div className={styles.galleryFrame} aria-label="ภาพประสบการณ์ด้านไอที">
      <motion.div
        className={styles.galleryGrid}
        animate={reduceMotion ? undefined : { scale: [1, 1.025, 1], x: [-3, 3, -3], y: [-2, 2, -2] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      >
        {galleryImages.map((image) => <GalleryImage key={image.src} {...image} />)}
      </motion.div>
      <div className={styles.galleryShade} />
    </div>
  );
}
