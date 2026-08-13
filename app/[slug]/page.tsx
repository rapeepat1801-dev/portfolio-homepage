import { notFound } from "next/navigation";
import { PortfolioPageShell } from "@/components/PortfolioPageShell";
import { ProfilePage } from "@/components/ProfilePage";
import { pageOrder, type PageSlug } from "@/data/portfolio";

export function generateStaticParams(){ return pageOrder.map(slug=>({slug})); }

export default async function PortfolioPage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  if(!pageOrder.includes(slug as PageSlug)) notFound();
  if(slug === "profile") return <ProfilePage/>;
  return <PortfolioPageShell slug={slug as PageSlug}/>;
}
