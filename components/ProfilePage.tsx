import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, BrainCircuit, Bug, Cable, Code2, CodeXml, Cpu,
  GraduationCap, Headphones, House, LayoutGrid, MessageSquareCode, Monitor,
  Network, Palette, PanelsTopLeft, PenTool, Rocket, Router, Search, Settings2,
  TabletSmartphone, TestTubeDiagonal, Wifi, Workflow, Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import styles from "./ProfilePage.module.css";
import { LoopTypingText } from "./LoopTypingText";
import { BackgroundGallery } from "./BackgroundGallery";

const profile = {
  name: "Rapeepat Rueangyot",
  thaiName: "ระพีพัฒน์ เรืองยศ",
  about: "I'm a Digital Business Technology student, and I enjoy hands-on IT work, especially IT Support, Networking, Web Development, and AI. I like solving real problems, learning by doing, and finding better ways to use technology in everyday work.",
  education: [
    { school: "Trang Technical College", years: "2025–Present", course: "Higher Vocational Certificate, Digital Business Technology" },
    { school: "Kantang Pittayakarn School", years: "2021–2024", course: "Science–Computer Program" },
  ],
};

type Skill = { title: string; icon: LucideIcon; items: string[]; featured?: boolean; logos?: boolean };
const skills: Skill[] = [
  { title: "IT Support & Hardware", icon: Monitor, featured: true, items: ["Hardware Troubleshooting", "PC Assembly", "Computer Maintenance", "Windows Setup", "Technical Support"] },
  { title: "Network", icon: Wifi, items: ["LAN / Wi-Fi", "LAN Cabling", "RJ45 Termination", "Cable Testing", "Basic Network Setup"] },
  { title: "Web Development", icon: Code2, logos: true, items: ["HTML", "CSS", "JavaScript", "React", "Node.js", "PHP", "MySQL"] },
  { title: "AI & Prompt Engineering", icon: BrainCircuit, items: ["Prompt Engineering", "AI-assisted Coding", "AI Debugging", "AI Research", "AI Workflow Optimization", "Rapid Prototyping"] },
  { title: "Web / UI Design", icon: PenTool, items: ["Web Design", "Responsive Design", "UI Layout", "Canva"] },
];

const itemIcons: Record<string, LucideIcon> = {
  "Hardware Troubleshooting": Wrench, "PC Assembly": Cpu, "Computer Maintenance": Settings2, "Windows Setup": Monitor, "Technical Support": Headphones,
  "LAN / Wi-Fi": Wifi, "LAN Cabling": Cable, "RJ45 Termination": Network, "Cable Testing": TestTubeDiagonal, "Basic Network Setup": Router,
  "Prompt Engineering": MessageSquareCode, "AI-assisted Coding": CodeXml, "AI Debugging": Bug, "AI Research": Search, "AI Workflow Optimization": Workflow, "Rapid Prototyping": Rocket,
  "Web Design": PanelsTopLeft, "Responsive Design": TabletSmartphone, "UI Layout": LayoutGrid, Canva: Palette,
};

const deviconUrls: Record<string, string> = {
  HTML: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/html5/html5-original.svg",
  CSS: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/css3/css3-original.svg",
  JavaScript: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/javascript/javascript-original.svg",
  React: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/react/react-original.svg",
  "Node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/nodejs/nodejs-original.svg",
  PHP: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/php/php-original.svg",
  MySQL: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/mysql/mysql-original.svg",
};

function TechLogo({ name }: { name: string }) {
  return <span className={styles.techIconWrap}><img className={styles.techLogo} src={deviconUrls[name]} alt={name} loading="lazy" /></span>;
}

export function ProfilePage() {
  const navigate = useNavigate();
  return (
    <main className={`${styles.page} viewportPage`}>
      <BackgroundGallery />
      <nav className={styles.topBar} aria-label="Page controls">
        <Link className={styles.homeButton} to="/"><House /> Home</Link>
        <button type="button" onClick={() => navigate(-1)}><ArrowLeft /> Back</button>
      </nav>
      <section className={`${styles.shell} viewportFrame`} aria-labelledby="profile-title">
        <span className={styles.frameBeam} aria-hidden="true" />
        <header className={styles.header}><span>01 / PROFILE</span><h1 id="profile-title">Profile</h1></header>
        <div className={styles.content}>
          <section className={styles.identity} aria-label="Profile summary">
            <p className={styles.role}><b>IT</b> Support &amp; Digital Business Technology Student</p>
            <LoopTypingText as="h2" text={profile.name} speed={75} holdMs={10000} />
            <p className={styles.thaiName}>{profile.thaiName}</p>
            <LoopTypingText className={styles.about} text={profile.about} speed={18} holdMs={30000} />
            <h3>Education</h3>
            <div className={styles.education}>
              {profile.education.map((item, index) => (
                <article className={`${styles.educationCard} ${index === 0 ? styles.highlightEducation : ""}`} key={item.school}>
                  <GraduationCap className={styles.educationIcon} />
                  <div><div className={styles.educationHeading}><h4>{item.school}</h4><span>{item.years}</span></div><p>{item.course}</p></div>
                </article>
              ))}
            </div>
          </section>
          <section className={styles.skillsPanel} aria-labelledby="skills-title">
            <h3 id="skills-title">Core Skills</h3>
            <div className={styles.skillRows}>
              {skills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <article className={`${styles.skillCard} ${skill.featured ? styles.featured : ""}`} key={skill.title}>
                    <Icon className={styles.skillIcon} /><h4>{skill.title}</h4>
                    {skill.logos ? <div className={styles.techGrid} aria-label="Web technologies">
                      {skill.items.map((item) => <span className={styles.techItem} key={item}><TechLogo name={item} /><small className={styles.techLabel}>{item}</small></span>)}
                    </div> : <div className={styles.visualGrid}>
                      {skill.items.map((item) => { const ItemIcon = itemIcons[item]; return <span className={styles.visualItem} key={item}><ItemIcon /><small>{item}</small></span>; })}
                    </div>}
                  </article>
                );
              })}
              <Link className={styles.nextButton} to="/passion">Next: Passion <ArrowRight /></Link>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
