// src/data/certificates.ts
export interface Certificate {
  id: number;
  title: string;
  category: string;
  image: string; // ใช้ path จากโฟลเดอร์ public
}

export const certificates: Certificate[] = [
  {
    id: 1,
    title: "Web Application Competition - Bronze Medal",
    category: "National Level",
    image: "/images/certificates/web-bronze.jpg", // เปลี่ยนชื่อไฟล์ให้ตรงกับของจริง
  },
  {
    id: 2,
    title: "Robotics Training",
    category: "Technology",
    image: "/images/certificates/Certificate (13)",
  },
  // เพิ่มรายการอื่นๆ ตามที่คุณมีไฟล์จริง
];