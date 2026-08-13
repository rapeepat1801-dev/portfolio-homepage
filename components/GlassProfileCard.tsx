"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { NavigationMenu } from "./NavigationMenu";
import { ProfileSection } from "./ProfileSection";
import styles from "./GlassProfileCard.module.css";

export function GlassProfileCard() {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const lens = lensRef.current;
    if (!card || !lens || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let frame: number | null = null;
    let mounted = true;
    let targetX=0, targetY=0, currentX=0, currentY=0;
    const radius=90;
    const render = () => {
      if (!mounted || !lensRef.current) return;
      const lerp=reduceMotion?.32:.18;
      currentX += (targetX-currentX)*lerp;
      currentY += (targetY-currentY)*lerp;
      const el=lensRef.current;
      el.style.transform=`translate3d(${currentX-radius}px,${currentY-radius}px,0)`;
      el.style.setProperty("--lens-x",`${currentX}px`);
      el.style.setProperty("--lens-y",`${currentY}px`);
      el.style.setProperty("--lens-left",`${currentX-radius}px`);
      el.style.setProperty("--lens-top",`${currentY-radius}px`);
      frame=Math.abs(targetX-currentX)>.1||Math.abs(targetY-currentY)>.1?requestAnimationFrame(render):null;
    };
    const move=(event:PointerEvent)=>{
      if(event.pointerType==="touch") return;
      const rect=card.getBoundingClientRect();
      if(!rect.width||!rect.height) return;
      lens.style.setProperty("--card-width",`${rect.width}px`);
      lens.style.setProperty("--card-height",`${rect.height}px`);
      lens.style.opacity="1";
      targetX=event.clientX-rect.left; targetY=event.clientY-rect.top;
      if(frame===null) frame=requestAnimationFrame(render);
    };
    const enter=(event:PointerEvent)=>{
      const rect=card.getBoundingClientRect();
      lens.style.setProperty("--card-width",`${rect.width}px`);
      lens.style.setProperty("--card-height",`${rect.height}px`);
      currentX=targetX=event.clientX-rect.left; currentY=targetY=event.clientY-rect.top;
      lens.style.opacity="1";
      if(frame===null) frame=requestAnimationFrame(render);
    };
    const leave=()=>{ if(frame!==null) cancelAnimationFrame(frame); frame=null; lens.style.opacity="0"; };
    card.addEventListener("pointermove",move,{passive:true});
    card.addEventListener("pointerenter",enter,{passive:true});
    card.addEventListener("pointerleave",leave,{passive:true});
    return()=>{ mounted=false; if(frame!==null) cancelAnimationFrame(frame); card.removeEventListener("pointermove",move); card.removeEventListener("pointerenter",enter); card.removeEventListener("pointerleave",leave); };
  },[reduceMotion]);

  return <motion.section ref={cardRef} className={styles.glassCard} aria-label="แนะนำตัวและเมนูหลัก"
    animate={reduceMotion?undefined:{y:[0,-1.5,0]}} transition={{duration:9,repeat:Infinity,ease:"easeInOut"}}>
    <div ref={lensRef} className={styles.liquidLens} aria-hidden="true">
      <div className={styles.magnifiedScene}><ProfileSection/><NavigationMenu/></div>
      <span className={styles.lensReflection}/>
    </div>
    <div className={styles.cardContent}><ProfileSection/><NavigationMenu/></div>
  </motion.section>;
}
