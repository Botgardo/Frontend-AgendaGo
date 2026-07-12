'use client'

import "@/src/styles/dashboard.css";

import AsideNavBar from "@/src/components/ui/AsideNavBar";
import PanelHeader from "@/src/components/ui/PanelHeader";
import Agenda from "@/src/components/dashboard/Agenda";
import Clientes from "@/src/components/dashboard/Clientes";
import Ventas from "@/src/components/dashboard/Ventas";
import Configuracion from "@/src/components/dashboard/Configuracion";
import { useState } from "react";

export default function PanelControl() {
  const [activeTab, setActiveTab] = useState<"agenda" | "clientes" | "ventas" | "configuracion">("agenda"); // Set the active tab to "dashboard" for the dashboard page
  return (
    <>
      <AsideNavBar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex flex-col min-h-screen panel-control-main">
        <PanelHeader />

        <main className="pt-1 pb-10 px-8">
          {activeTab === "agenda" && <Agenda />}
          {activeTab === "clientes" && <Clientes />}
          {activeTab === "ventas" && <Ventas />}
          {activeTab === "configuracion" && <Configuracion />}
        </main>
      </div>
    </>
  );
}
