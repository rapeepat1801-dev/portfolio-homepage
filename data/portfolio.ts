export const pageOrder = ["profile", "passion", "project", "certificate", "activities"] as const;
export type PageSlug = typeof pageOrder[number];

export const pageMeta: Record<PageSlug, { index:string; title:string; eyebrow:string }> = {
  profile:{index:"01",title:"Profile",eyebrow:"Identity, skills & education"},
  passion:{index:"02",title:"Passion",eyebrow:"Curiosity shaped by hands-on work"},
  project:{index:"03",title:"Project",eyebrow:"Selected digital work"},
  certificate:{index:"04",title:"Certificate",eyebrow:"Curated achievements & learning"},
  activities:{index:"05",title:"Activities",eyebrow:"Practical experience in action"},
};

export const skillGroups = [
  {title:"IT Support & Hardware",items:["Hardware Troubleshooting","PC Assembly","Computer Maintenance","Windows Installation & Setup","Software Installation","Driver / Peripheral Setup","Technical Support","Problem Diagnosis"]},
  {title:"Network",items:["LAN / Wi-Fi","LAN Cabling","RJ45 Termination","Cable Testing","Basic Router / Network Setup","Basic Network Troubleshooting"]},
  {title:"Web Development",items:["HTML","CSS","JavaScript","React","Node.js","PHP","MySQL","Responsive Web Design","UI Development"]},
  {title:"Web / UI Design",items:["Website Design","UI Layout","Responsive Design","Canva","Visual Design","Basic UX Thinking"]},
  {title:"AI & Prompt Engineering",featured:true,items:["AI Tools & Prompting","Prompt Engineering","AI-assisted Coding","AI-assisted Debugging","Research with AI","AI for UI / Design Ideation","AI Content Assistance","AI Workflow Optimization","AI Rapid Prototyping","AI Problem Solving","AI-assisted Learning","AI Automation Concepts"]},
  {title:"Personal / Practical Skills",items:["Problem Solving","Self-learning","Hands-on Learning","Adaptability","Technical Curiosity","Continuous Learning"]},
];

export const education = [
  {school:"Trang Technical College",years:"2025 – Present",course:"Higher Vocational Certificate · Digital Business Technology"},
  {school:"Kantang Pittayakarn School",years:"2021 – 2024",course:"Science – Computer Program"},
];

export const activities = [
  {title:"Computer Hardware & Repair",text:"Hands-on experience in computer maintenance, component installation, and troubleshooting.",image:"/images/activities/hardware-repair.jpg",featured:true},
  {title:"School Computer Improvement",text:"Helped improve and assemble approximately 20 computers for school use.",image:"/images/activities/computer-maintenance.jpg",featured:true},
  {title:"Technical Activities",text:"Practical computer work and collaborative technical learning.",image:"/images/activities/technical-learning.jpg",featured:true},
  {title:"Competition Experience",text:"Participated in student skills and technology-related competitions.",image:"/images/activities/competition.jpg"},
  {title:"Awards & Recognition",text:"Recognition received through verified school activities and participation.",image:"/images/activities/recognition.jpg"},
  {title:"Team & School Activities",text:"Participated in collaborative school, event, and community activities.",image:"/images/activities/team-activity.jpg"},
];

export const certificates = ["Web Application","Robotics","IT / Technology","Training & Learning","Leadership","Activities"].map((category,index)=>({category,image:`/images/certificates/${String(index+1).padStart(2,"0")}.jpg`}));

export const featuredProject = {
  title:"OMODA & JAECOO Trang — Digital Showroom",
  type:"Educational Digital Showroom Prototype",
  description:"An interactive digital showroom prototype designed to demonstrate a modern customer journey from vehicle discovery to test-drive booking and staff lead management.",
  features:["Multiple vehicle models","Vehicle specifications and pricing","Exterior color selection","Interior / exterior views","Test-drive booking","Lead management using localStorage","Staff login","Lead editing / status controls","Sales / reservation dashboard","Responsive UI","Educational / non-official disclaimer"],
  demo:"https://rapeepat1801-dev.github.io/Projectrapeepatjaecooomoda/",
  screenshots:[1,2,3].map(n=>`/images/projects/omoda/0${n}.jpg`),
};
