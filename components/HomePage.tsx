"use client";

import { BackgroundGallery } from "./BackgroundGallery";
import { GlassProfileCard } from "./GlassProfileCard";
import { Mouse, ChevronDown } from "lucide-react";
import { SectionShell } from "./SectionShell";
import styles from "./HomePage.module.css";

export function HomePage() {
  return (
    <>
      <main className={styles.homeShell}>
        <BackgroundGallery />
        <GlassProfileCard />
        <div className={styles.scrollIndicator} aria-hidden="true">
          <span><Mouse /> Scroll to explore</span>
          <ChevronDown />
        </div>
      </main>
      {(["profile", "passion", "project", "certificate", "activities"] as const).map((id) => (
        <SectionShell key={id} id={id} />
      ))}
    </>
  );
}
