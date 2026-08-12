import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rapeepat Rueangyot | IT Portfolio",
  description: "IT Support, Network, Hardware and Web Design portfolio",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}
