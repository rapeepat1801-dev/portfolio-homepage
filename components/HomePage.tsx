import { BriefcaseBusiness, ChevronDown, Mouse } from "lucide-react";
import { BackgroundGallery } from "./BackgroundGallery";
import { GlassProfileCard } from "./GlassProfileCard";
import styles from "./HomePage.module.css";
import reducedStyles from "./HomeReducedMotion.module.css";
export function HomePage(){return <main className={`${styles.homeShell} ${reducedStyles.root} viewportPage`}><BackgroundGallery/><div className={styles.brand}><BriefcaseBusiness/><strong>Rapeepat Rueangyot</strong><i/>IT Portfolio</div><div className={styles.homeStage}><GlassProfileCard/></div><div className={styles.scrollIndicator} aria-hidden="true"><Mouse/><span>Scroll to explore</span><ChevronDown/></div></main>}
