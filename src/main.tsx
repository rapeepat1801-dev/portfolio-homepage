import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HomePage } from "../components/HomePage";
import { ProfilePage } from "../components/ProfilePage";
import { PortfolioPageShell } from "../components/PortfolioPageShell";
import "../app/globals.css";

export default function App() {
  return <BrowserRouter><Routes><Route path="/" element={<HomePage/>}/><Route path="/profile" element={<ProfilePage/>}/><Route path="/:slug" element={<RoutePage/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></BrowserRouter>;
}
function RoutePage(){ const slug=location.pathname.slice(1) as any; return ["passion","project","certificate","activities"].includes(slug)?<PortfolioPageShell slug={slug}/>:<Navigate to="/" replace/>; }

createRoot(document.getElementById("root")!).render(<React.StrictMode><App/></React.StrictMode>);
