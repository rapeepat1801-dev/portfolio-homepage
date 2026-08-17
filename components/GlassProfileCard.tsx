import { NavigationMenu } from "./NavigationMenu";import { ProfileSection } from "./ProfileSection";import styles from "./GlassProfileCard.module.css";
export function GlassProfileCard(){return <section className={styles.glassCard} aria-label="ข้อมูลแนะนำตัวและเมนูหลัก"><div className={styles.reflection}/><div className={styles.borderBeam}/><ProfileSection/><NavigationMenu/></section>}
