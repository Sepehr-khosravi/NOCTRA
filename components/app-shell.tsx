"use client";
import { useEffect, useState } from "react";
import { Search, Sun, Moon, Monitor, Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/sidebar";
import { Player } from "@/components/player";
import { ThemeProvider, useTheme } from "@/components/theme-provider";
function Topbar({ onMenu }: { onMenu: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const { theme, setTheme } = useTheme();
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (query.trim()) router.push(`/search?q=${encodeURIComponent(query.trim())}`); };
  return <header className="topbar">
    <button className="mobile-menu" onClick={onMenu} aria-label="Toggle menu"><Menu size={21}/></button>
    <form className="top-search" onSubmit={submit}><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tracks, artists, moods..."/><kbd>↵</kbd></form>
    <div className="top-actions">
      <div className="theme-switch" aria-label="Theme">
        <button title="System theme" className={theme === "system" ? "selected" : ""} onClick={() => setTheme("system")}><Monitor size={15}/></button>
        <button title="Light theme" className={theme === "light" ? "selected" : ""} onClick={() => setTheme("light")}><Sun size={15}/></button>
        <button title="Dark theme" className={theme === "dark" ? "selected" : ""} onClick={() => setTheme("dark")}><Moon size={15}/></button>
      </div>
      <span className="avatar">N</span>
    </div>
  </header>;
}
function ShellContent({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => { document.body.classList.toggle("menu-open", menuOpen); return () => document.body.classList.remove("menu-open"); }, [menuOpen]);
  return <div className="app-shell">
    <div className={`sidebar-overlay ${menuOpen ? "show" : ""}`} onClick={() => setMenuOpen(false)}/>
    <div className={menuOpen ? "sidebar-mobile open" : "sidebar-mobile"}><button className="close-menu" onClick={() => setMenuOpen(false)}><X/></button><Sidebar/></div>
      <div className="desktop-sidebar"><Sidebar/></div>
      <main className="main-area">
        <Topbar onMenu={() => setMenuOpen(true)} />
      
        <div className="page-content">{children}</div>
      
        <footer className="site-credit">
          DESIGNED & BUILT BY
          <span> SEPEHR KHOSRAVI</span>
          <b> · </b>
          NOCTRA © 2026
        </footer>
      </main>
      <Player/>
  </div>;
}
export function AppShell({ children }: { children: React.ReactNode }) {
  return <ThemeProvider><ShellContent>{children}</ShellContent></ThemeProvider>;
}
