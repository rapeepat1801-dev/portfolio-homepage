import { ArrowRight, Mail } from "lucide-react";
import { TypingText } from "./TypingText";
import styles from "./ProfileSection.module.css";
import typingStyles from "./TypingText.module.css";

export function ProfileSection() {
  return <div className={styles.profileSection}>
    <div className={styles.avatarRing}><div className={styles.avatar} role="img" aria-label="รูปโปรไฟล์ของระพีพัฒน์" /></div>
    <div className={styles.profileCopy}>
      <p className={styles.eyebrow}>สวัสดีครับ <span>👋</span></p>
      <TypingText name="Rapeepat Rueangyot" role="IT Support / Network / Hardware / Web Design">
        {({ name, role }) => {
          const firstName = name.slice(0, 8);
          const lastName = name.length > 8 ? name.slice(9) : "";
          const caretAfterFirstName = name.length <= 8;
          return <>
            <h1 aria-label="Rapeepat Rueangyot"><span>{firstName}{caretAfterFirstName && <i className={typingStyles.nameCaret} aria-hidden="true" />}</span><span>{lastName}{!caretAfterFirstName && <i className={typingStyles.nameCaret} aria-hidden="true" />}</span></h1>
            <p className={styles.thaiName}>ระพีพัฒน์ เรืองยศ</p>
            <p className={typingStyles.typingText} aria-label="IT Support / Network / Hardware / Web Design"><span>{role}</span><i aria-hidden="true" /></p>
          </>;
        }}
      </TypingText>
      <div className={styles.actions}>
        <a className={styles.primary} href="/profile">View Portfolio <ArrowRight /></a>
        <a className={styles.secondary} href="mailto:rapeepat1801@gmail.com"><Mail />Contact</a>
      </div>
    </div>
  </div>;
}
