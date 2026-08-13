"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, House } from "lucide-react";
import styles from "./ProfilePage.module.css";
import polish from "./ProfilePolish.module.css";
import { LoopTypingText } from "./LoopTypingText";

const profile = {
  role: "IT Support & Digital Business Technology Student",
  name: "Rapeepat Rueangyot",
  thaiName: "ระพีพัฒน์ เรืองยศ",
  about: "A Higher Vocational Certificate student in Digital Business Technology with strong interests in IT Support, Networking, Web Development and AI. Skilled in using AI tools and prompt engineering for coding, debugging, research, design ideation and workflow improvement. I enjoy hands-on learning and applying technology to real business problems.",
  education: [
    { school: "Trang Technical College", years: "2025–Present", course: "Higher Vocational Certificate, Digital Business Technology" },
    { school: "Kantang Pittayakarn School", years: "2021–2024", course: "Science–Computer Program" },
  ],
  skills: [
    { title: "IT Support & Hardware", items: ["Hardware Troubleshooting", "PC Assembly", "Computer Maintenance", "Windows Setup", "Technical Support"] },
    { title: "Network", items: ["LAN / Wi-Fi", "LAN Cabling", "RJ45 Termination", "Cable Testing", "Basic Network Setup"] },
    { title: "Web Development", items: ["HTML", "CSS", "JavaScript", "React", "Node.js", "PHP", "MySQL"] },
    { title: "AI & Prompt Engineering", items: ["Prompt Engineering", "AI-assisted Coding", "AI Debugging", "AI Research", "AI Workflow Optimization", "Rapid Prototyping"] },
    { title: "Web / UI Design", items: ["Web Design", "Responsive Design", "UI Layout", "Canva"] },
  ],
};

export function ProfilePage() {
  const router = useRouter();
  return (
    <main className={styles.page}>
      <nav className={styles.topBar}>
        <Link href="/"><House /> Home</Link>
        <button onClick={() => router.back()}><ArrowLeft /> Back</button>
      </nav>
      <section className={styles.shell}>
        <header className={polish.leftHeader}><p>01 / PROFILE</p><h1>Profile</h1></header>
        <div className={styles.columns}>
          <div className={styles.identity}>
            <p className={`${styles.role} ${polish.role}`}><span>IT</span> Support & Digital Business Technology Student</p>
            <LoopTypingText as="h2" text={profile.name} speed={75} holdMs={10000}/>
            <p className={styles.thaiName}>{profile.thaiName}</p>
            <LoopTypingText className={styles.about} text={profile.about} speed={18} holdMs={30000}/>
            <h3>Education</h3>
            <div className={styles.education}>
              {profile.education.map((item,index) => <article className={index===0?`${styles.highlightEducation} ${polish.educationHighlight}`:""} key={item.school}><div><h4>{item.school}</h4><span>{item.years}</span></div><p>{item.course}</p></article>)}
            </div>
          </div>
          <div className={styles.skills}>
            <h3>Core Skills</h3>
            {profile.skills.map((group,index) => <article className={index===0?polish.itSupportCard:""} key={group.title}><h4>{group.title}</h4><div>{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}
            <Link className={polish.nextButton} href="/passion">Next: Passion <ArrowRight/></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
