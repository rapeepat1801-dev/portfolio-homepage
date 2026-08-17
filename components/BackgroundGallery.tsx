import { galleryImages } from "@/data/home";
import { GalleryImage } from "./GalleryImage";
import styles from "./BackgroundGallery.module.css";

export function BackgroundGallery(){return <div className={styles.galleryFrame} aria-label="ภาพประสบการณ์จริง"><div className={styles.galleryGrid}>{galleryImages.map(image=><GalleryImage key={image.src}{...image}/>)}</div><div className={styles.galleryShade}/><div className={styles.dividerLights} aria-hidden="true"><i/><i/><i/><i/><i/><i/></div></div>}
