'use client'
import { useState } from "react";

type AsideNavBarProps = {
  activeTab: "agenda" | "clientes" | "ventas" | "configuracion";
  setActiveTab: (tab: "agenda" | "clientes" | "ventas" | "configuracion") => void;
};

export default function AsideNavBar({activeTab, setActiveTab}:AsideNavBarProps) {
  return (
        <aside className="sidebar">
            <div className="brand" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4.5" width="18" height="16" rx="4" stroke="white" strokeWidth="1.8"/><path d="M3 9.5H21" stroke="white" strokeWidth="1.8"/><path d="M8 2.5V6.5M16 2.5V6.5" stroke="white" strokeWidth="1.8" strokeLinecap="round"/><circle cx="8" cy="14" r="1.3" fill="white"/><circle cx="12" cy="14" r="1.3" fill="white"/></svg>
            </div>
            <nav className="nav">
            <button className={`nav-item cursor-pointer ${activeTab === "agenda" ? "active" : ""}`} data-target="agenda" onClick={() => setActiveTab("agenda")}>
                <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4.5" width="18" height="16" rx="4" stroke="currentColor" strokeWidth="1.8"/><path d="M3 9.5H21" stroke="currentColor" strokeWidth="1.8"/><path d="M8 2.5V6.5M16 2.5V6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
                <span className="tip">Agenda</span>
            </button>
            <button className={`nav-item cursor-pointer ${activeTab === "clientes" ? "active" : ""}`} data-target="clientes" onClick={() => setActiveTab("clientes")}>
                <svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.8"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><path d="M15.5 5.2c1.6.4 2.8 1.9 2.8 3.6 0 1.7-1.2 3.2-2.8 3.6M20 19.5c0-2.8-1.9-5.1-4.5-5.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
                <span className="tip">Clientes</span>
            </button>
            <button className={`nav-item cursor-pointer ${activeTab === "ventas" ? "active" : ""}`} data-target="ventas" onClick={() => setActiveTab("ventas")}>
                <svg viewBox="0 0 24 24" fill="none"><path d="M12 2.5v19M17 6.8c0-1.8-2-3.1-5-3.1s-5 1.4-5 3.4c0 4 10 2 10 6 0 2-2 3.4-5 3.4s-5-1.3-5-3.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
                <span className="tip">Ventas</span>
            </button>
            <button className={`nav-item cursor-pointer ${activeTab === "configuracion" ? "active" : ""}`} data-target="configuracion" onClick={() => setActiveTab("configuracion")}>
                <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3.1" stroke="currentColor" strokeWidth="1.8"/><path d="M19.4 13.5a1.7 1.7 0 000-3l1-1.7-1.7-1.7-1.7 1a1.7 1.7 0 00-3 0l-1-1.7-1.7 1.7 1 1.7a1.7 1.7 0 00-3 0l-1.7-1-1.7 1.7 1 1.7a1.7 1.7 0 000 3l-1 １．７z" stroke="currentColor" strokeWidth="１．３" strokeLinejoin="round"/></svg>
                <span className="tip">Configuración</span>
            </button>
            </nav>
            <div className="sidebar-foot">
            <div className="avatar-mini">MD</div>
            </div>
        </aside>
  );
}