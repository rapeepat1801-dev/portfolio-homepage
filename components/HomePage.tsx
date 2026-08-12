"use client";

import { BackgroundGallery } from "./BackgroundGallery";
import { GlassProfileCard } from "./GlassProfileCard";
import styles from "./HomePage.module.css";

export function HomePage() {
  return (
    <main className={styles.homeShell}>
      <BackgroundGallery />
      <GlassProfileCard />
    </main>
  );
}
