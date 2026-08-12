"use client";

import { useEffect, useState } from "react";
import styles from "./TypingText.module.css";

export function TypingText({ text }: { text: string }) {
  const [value, setValue] = useState("");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setValue(text); return; }
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1; setValue(text.slice(0, index));
      if (index >= text.length) window.clearInterval(timer);
    }, 42);
    return () => window.clearInterval(timer);
  }, [text]);
  return <p className={styles.typingText}><span>{value}</span><i aria-hidden="true" /></p>;
}
