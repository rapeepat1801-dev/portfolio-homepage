"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";
import { NavigationMenu } from "./NavigationMenu";
import { ProfileSection } from "./ProfileSection";
import styles from "./GlassProfileCard.module.css";

export function GlassProfileCard() {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const spotX = useSpring(useMotionValue(0), { stiffness: 90, damping: 22 });
  const spotY = useSpring(useMotionValue(0), { stiffness: 90, damping: 22 });
  const spotOpacity = useMotionValue(0);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame: number | null = null;
    let mounted = true;
    let clientX = 0;
    let clientY = 0;

    const renderPointer = () => {
      frame = null;
      if (!mounted || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      rotateY.set(((clientX - rect.left) / rect.width - 0.5) * 4);
      rotateX.set(-((clientY - rect.top) / rect.height - 0.5) * 4);
      spotX.set(clientX - rect.left - 165);
      spotY.set(clientY - rect.top - 165);
    };
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      clientX = event.clientX;
      clientY = event.clientY;
      if (frame === null) frame = window.requestAnimationFrame(renderPointer);
    };
    const handlePointerEnter = () => spotOpacity.set(1);
    const handlePointerLeave = () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
      rotateX.set(0);
      rotateY.set(0);
      spotOpacity.set(0);
    };

    card.addEventListener("pointermove", handlePointerMove, { passive: true });
    card.addEventListener("pointerenter", handlePointerEnter, { passive: true });
    card.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    return () => {
      mounted = false;
      if (frame !== null) window.cancelAnimationFrame(frame);
      card.removeEventListener("pointermove", handlePointerMove);
      card.removeEventListener("pointerenter", handlePointerEnter);
      card.removeEventListener("pointerleave", handlePointerLeave);
      rotateX.set(0);
      rotateY.set(0);
      spotOpacity.set(0);
    };
  }, [reduceMotion, rotateX, rotateY, spotOpacity, spotX, spotY]);

  return (
    <motion.section
      ref={cardRef}
      className={styles.glassCard}
      aria-label="แนะนำตัวและเมนูหลัก"
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      animate={reduceMotion ? undefined : { y: [-6, 6, -6] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className={styles.cardInnerGradient} aria-hidden="true" />
      <motion.div className={styles.glassSpotlight} aria-hidden="true" style={{ x: spotX, y: spotY, opacity: spotOpacity }} />
      <ProfileSection />
      <NavigationMenu />
    </motion.section>
  );
}
