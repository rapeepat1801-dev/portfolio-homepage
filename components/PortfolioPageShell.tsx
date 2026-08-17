// @ts-nocheck -- route validity is guarded by RoutePage before this component renders.
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, BrainCircuit, BriefcaseBusiness, Cable, CalendarDays, Code2, CodeXml, ExternalLink, House, LayoutGrid, MessageSquareCode, Network, Palette, PanelsTopLeft, PenTool, Rocket, Search, TabletSmartphone, TestTubeDiagonal, Wifi, Workflow } from "lucide-react";
import { activities, certificates, featuredProject, pageMeta, pageOrder, type PageSlug } from "@/data/portfolio";
import styles from "./PortfolioPageShell.module.css";

const passion="My interest in computers and technology began early and grew through hands-on learning—repairing hardware, exploring networks, building web interfaces, and using AI as a practical working tool. I enjoy solving real problems, learning new technology quickly, and applying reliable IT skills in real business and hospitality environments.";
const passionCopy="I enjoy learning technology through hands-on work — repairing computers, exploring networks, building web interfaces and using AI as a practical tool. My goal is to keep improving these skills and use them in real business and hospitality environments.";
const passionCopyExact="I enjoy learning technology through hands-on work "+String.fromCharCode(0x2014)+" repairing computers, exploring networks, building web interfaces and using AI as a practical tool. My goal is to keep improving these skills and use them in real business and hospitality environments.";
const interests=[
 {title:"AI & Prompting",icon:BrainCircuit,text:"Using AI tools and prompt engineering for learning, research, coding, and practical problem solving.",tags:["Prompt Engineering","AI Tools","AI Research","AI Workflows"],featured:true},
 {title:"Web Development",icon:Code2,text:"Building responsive, user-friendly websites with clean structure and modern technologies.",tags:["HTML","CSS","JavaScript","React","Node.js"]},
 {title:"UI / UX & Visual Design",icon:Palette,text:"Designing clear interfaces and visual layouts that improve real user experiences.",tags:["UI Design","Responsive Design","Canva","Prototyping"],featured:true},
 {title:"Networking & Systems",icon:Wifi,text:"Learning reliable LAN, cabling, testing, and basic network setup.",tags:["LAN / Wi-Fi","LAN Cabling","RJ45 Termination","Cable Testing"]},
];
function LegacyPassionPage(){return <div className={styles.passionLayout}><section className={styles.passionIntro}><p className={styles.themeBadge}>AI-DRIVEN LEARNING & CREATIVE TECHNOLOGY</p><p className={styles.lead}>{passion}</p><div className={styles.strengths}>{["Curious Mindset","Practical Problem Solver","Always Learning"].map(x=><span key={x}>{x}</span>)}</div><article className={`${styles.glassCard} ${styles.businessCard}`}><BriefcaseBusiness/><div><h4>Business Technology</h4><p>Understanding how practical technology supports efficient business operations.</p></div></article></section><div className={styles.interestGrid}>{interests.map(({title,icon:Icon,text,tags,featured})=><article key={title} className={`${styles.glassCard} ${featured?styles.featured:""}`}><Icon/><div><h4>{title}</h4><p>{text}</p></div><div className={styles.tags}>{tags.map(x=><span key={x}>{x}</span>)}</div></article>)}</div></div>}
function PassionPage(){
 const techLogos=[
  ["HTML5","https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/html5/html5-original.svg"],["CSS3","https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/css3/css3-original.svg"],["JavaScript","https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/javascript/javascript-original.svg"],["React","https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/react/react-original.svg"],["Node.js","https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/nodejs/nodejs-original.svg"]
 ];
 const cards=[
  {title:"AI & Prompting",icon:BrainCircuit,text:"Using AI tools and prompt engineering for learning, research, coding, and practical problem solving.",featured:true,items:[[MessageSquareCode,"Prompt Engineering"],[BrainCircuit,"AI Tools"],[Search,"AI Research"],[Workflow,"AI Workflows"]]},
  {title:"Web Development",icon:Code2,text:"Building responsive, user-friendly websites with modern technologies.",logos:true},
  {title:"UI / UX & Visual Design",icon:Palette,text:"Designing clear interfaces and visual layouts that improve real user experiences.",featured:true,items:[[PanelsTopLeft,"UI Design"],[TabletSmartphone,"Responsive Design"],[Palette,"Canva"],[PenTool,"Prototyping"]]},
  {title:"Networking & Systems",icon:Wifi,text:"Learning reliable LAN, cabling, testing, and basic network setup.",items:[[Wifi,"LAN / Wi-Fi"],[Cable,"LAN Cabling"],[Network,"RJ45 Termination"],[TestTubeDiagonal,"Cable Testing"]]},
 ];
 return <div className={styles.passionLayout}>
  <section className={styles.passionIntro}><p className={styles.themeBadge}>AI-DRIVEN LEARNING &amp; CREATIVE TECHNOLOGY</p><p className={styles.lead}>{passionCopyExact}</p><div className={styles.strengths}>{[[BrainCircuit,"Curious Mindset"],[Code2,"Practical Problem Solver"],[Rocket,"Always Learning"]].map(([Icon,label])=><span key={label as string}><Icon/><b>{label as string}</b></span>)}</div><article className={`${styles.glassCard} ${styles.businessCard}`}><BriefcaseBusiness/><div><h4>Business Technology</h4><p>Using practical technology to support smoother and more efficient work.</p></div></article></section>
  <div className={styles.interestGrid}>{cards.map(({title,icon:Icon,text,featured,items,logos})=><article key={title} className={`${styles.glassCard} ${featured?styles.featured:""}`}><Icon/><div><h4>{title}</h4><p>{text}</p></div>{logos?<div className={styles.passionTechGrid}>{techLogos.map(([name,src])=><span className={styles.passionTechItem} key={name as string}><img src={src as string} alt={name as string}/><small>{name as string}</small></span>)}</div>:<div className={styles.passionVisualGrid}>{items?.map(([ItemIcon,label])=><span key={label as string}><ItemIcon/><small>{label as string}</small></span>)}</div>}</article>)}</div>
 </div>
}
function ProjectPage(){
 const p=featuredProject;
 const featureItems=[
  ["Multiple Vehicle Models",LayoutGrid],["Specifications & Pricing",CodeXml],["Color Selection",Palette],["Test-drive Booking",CalendarDays],
  ["Lead Management",Workflow],["Staff Login",House],["Dashboard",PanelsTopLeft],["Responsive Design",TabletSmartphone]
 ] as const;
 const techLogos=[
  ["React","https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/react/react-original.svg"],
  ["JavaScript","https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/javascript/javascript-original.svg"],
  ["CSS3","https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/css3/css3-original.svg"],
  ["HTML5","https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/html5/html5-original.svg"],
  ["Node.js","https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/nodejs/nodejs-original.svg"],
  ["Vite","https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/vitejs/vitejs-original.svg"]
 ] as const;
 return <div className={styles.projectPageBody}>
  <div className={`${styles.projectLayout} ${styles.projectPage}`}>
  <section className={styles.projectShowcase} aria-label="OMODA and JAECOO project previews">
   <div className={styles.showcaseStage}>
   <div className={styles.desktopPreview}>
     <img src="/images/projects/omoda/desktop-showroom.png" alt="OMODA and JAECOO desktop showroom preview" />
     <span className={styles.previewCaption}>Desktop preview</span>
   </div>
    <div className={styles.secondaryPreview}>
     <img src="/images/projects/omoda/desktop-intro.png" alt="OMODA and JAECOO educational introduction preview" />
     <span>Intro preview</span>
    </div>
    <div className={`${styles.phonePreview} ${styles.phonePrimary}`}><div className={styles.phoneBezel}><img src="/images/projects/omoda/mobile-showroom.png" alt="OMODA and JAECOO mobile showroom preview" /></div></div>
    <div className={`${styles.phonePreview} ${styles.phoneSecondary}`}><div className={styles.phoneBezel}><img src="/images/projects/omoda/mobile-intro.png" alt="OMODA and JAECOO mobile educational introduction preview" /></div></div>
   </div>
   <p className={styles.showcaseNote}>Real project previews · desktop + mobile responsive views</p>
  </section>
  <section className={styles.projectInfo}>
   <div className={styles.projectInfoTop}><span className={styles.projectBadge}>FEATURED PROJECT</span><span className={styles.projectCategory}>Web Application</span></div>
   <h2>OMODA &amp; JAECOO Trang<br/>Digital Showroom</h2>
   <div className={styles.projectStatus}><span>Educational Prototype</span><span>Non-official Project</span><span>Responsive</span></div>
   <p className={styles.projectDescription}>An educational digital showroom prototype built to explore a modern vehicle browsing experience, responsive UI, and practical customer interaction flows for a real business context.</p>
   <div className={styles.projectFeatures}>{featureItems.map(([label,Icon])=><span key={label}><Icon/><b>{label}</b></span>)}</div>
   <div className={styles.projectTech}><p className={styles.projectTechLabel}>TECHNOLOGIES USED</p><div className={styles.projectTechGrid}>{techLogos.map(([name,src])=><span key={name}><img src={src} alt={name}/><small>{name}</small></span>)}</div></div>
   <div className={styles.projectActions}><a className={styles.projectPrimary} href={p.demo} target="_blank" rel="noreferrer">Live Demo <ArrowRight/></a><a className={styles.projectSecondary} href="#case-study">Case Study <ArrowRight/></a></div>
  </section>
  </div>
  <section className={styles.caseStudy} id="case-study" aria-label="Project case study">
   <div><p className={styles.projectTechLabel}>CASE STUDY</p><h3>From idea to an educational showroom prototype</h3></div>
   <div className={styles.caseStudyGrid}>
    <article><strong>Challenge</strong><p>Create an educational digital showroom demonstrating a modern vehicle browsing experience.</p></article>
    <article><strong>Solution</strong><p>Built a responsive showroom with vehicle information, test-drive interaction and staff-side lead workflow.</p></article>
    <article className={styles.caseStudyWide}><strong>What I Worked On</strong><ul><li>Responsive interface</li><li>Vehicle browsing UI</li><li>Specifications / pricing</li><li>Test-drive booking</li><li>Lead management</li><li>Staff workflow</li><li>UI/UX implementation</li></ul></article>
   </div>
   <a className={styles.caseStudyBack} href="#top">Back to Project ↑</a>
  </section>
 </div>
}
function CertificatePage(){
  return (
    <div className={styles.gallery}>
      {certificates.map((c, i) => (
        <article className={styles.mediaCard} key={c.id || c.category}>
          {/* ใช้ <img> แทน background-image เพื่อให้รูปขึ้นชัดเจน */}
          <div className={styles.certImageWrapper}>
            <img src={c.image} alt={c.title || c.category} className={styles.certImage} />
          </div>
          <div className={styles.certInfo}>
            <span className={styles.certBadge}>{c.category}</span>
            <h3>{c.title || `Certificate ${String(i + 1).padStart(2, "0")}`}</h3>
          </div>
        </article>
      ))}
    </div>
  );
}
function ActivitiesPage(){return <div className={styles.activitiesGrid}>{activities.map((a,i)=><article className={`${styles.mediaCard} ${a.featured?styles.featuredMedia:""}`} key={a.title}><div style={{backgroundImage:`linear-gradient(#09070b22,#09070b99),url(${a.image})`}}><span>{i<3?"Practical IT":"Experience"}</span></div><h3>{a.title}</h3><p>{a.text}</p><small><CalendarDays/> Portfolio experience</small></article>)}</div>}
export function PortfolioPageShell({slug}:{slug:PageSlug}){const navigate=useNavigate(),index=pageOrder.indexOf(slug),meta=pageMeta[slug];const content={passion:<PassionPage/>,project:<ProjectPage/>,certificate:<CertificatePage/>,activities:<ActivitiesPage/>}[slug];return <main className={`${styles.page} viewportPage ${slug === "project" ? styles.projectRoute : ""}`}><nav className={styles.topNav}><Link className={styles.homeButton} to="/"><House/> Home</Link><button onClick={()=>navigate(-1)}><ArrowLeft/> Back</button></nav><section className={`${styles.shell} viewportFrame`}><header className={styles.header}><p>{meta.index} / {slug.toUpperCase()}</p><h1>{meta.title}</h1></header><div className={styles.content}>{content}</div><footer className={styles.pageNav}>{index>0?<Link to={`/${pageOrder[index-1]}`}><ArrowLeft/> {pageMeta[pageOrder[index-1]].title}</Link>:<span/>}{index<pageOrder.length-1?<Link to={`/${pageOrder[index+1]}`}>{pageMeta[pageOrder[index+1]].title} <ArrowRight/></Link>:<Link to="/"><House/> Return Home</Link>}</footer></section></main>}
