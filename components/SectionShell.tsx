import type { ReactNode } from "react";
import styles from "./SectionShell.module.css";

type SectionShellProps = {
  id: "profile" | "passion" | "project" | "certificate" | "activities";
  children?: ReactNode;
};

export function SectionShell({ id, children }: SectionShellProps) {
  return (
    <section id={id} className={styles.sectionShell} aria-label={id}>
      <div className={styles.glassSurface}>{children}</div>
    </section>
  );
}
