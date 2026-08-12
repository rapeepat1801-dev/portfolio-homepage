import { Award, FolderKanban, Heart, UserRound, UsersRound } from "lucide-react";

export const galleryImages = [
  { src: "/images/gallery/01.jpg", alt: "ซ่อมและตรวจสอบคอมพิวเตอร์", className: "gallery-a" },
  { src: "/images/gallery/02.jpg", alt: "ประกอบคอมพิวเตอร์", className: "gallery-b" },
  { src: "/images/gallery/03.jpg", alt: "ติดตั้งระบบ Network และ LAN", className: "gallery-c" },
  { src: "/images/gallery/04.jpg", alt: "ออกแบบเว็บไซต์", className: "gallery-d" },
  { src: "/images/gallery/05.jpg", alt: "ประสบการณ์กิจกรรม", className: "gallery-e" },
  { src: "/images/gallery/06.jpg", alt: "ใบประกาศและรางวัล", className: "gallery-f" },
];

export const navigationItems = [
  { label: "Profile", href: "#profile", icon: UserRound, color: "#ff4d9d" },
  { label: "Passion", href: "#passion", icon: Heart, color: "#a855f7" },
  { label: "Project", href: "#project", icon: FolderKanban, color: "#fb7185" },
  { label: "Certificate", href: "#certificate", icon: Award, color: "#c084fc" },
  { label: "Activities", href: "#activities", icon: UsersRound, color: "#fb923c" },
];
