import Button from "@/src/components/ui/Button"
import Link from "next/link"

export default function LeftPanel() {
    return (
            <div className="relative bg-[linear-gradient(145deg,#1A0536_0%,#0D0B14_60%)] flex flex-col justify-between px-14 py-12 overflow-hidden
                        before:content-[''] before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_80%_70%_at_30%_40%,rgba(107,33,168,0.28)_0%,transparent_65%)] before:pointer-events-none">

                <div className="absolute inset-0 pointer-events-none
                                    bg-[linear-gradient(rgba(147,51,234,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(147,51,234,0.05)_1px,transparent_1px)]
                                    bg-size-[40px_40px]
                                    mask-image-[radial-gradient(ellipse_80%_80%_at_50%_50%,black_30%,transparent_100%)]"></div>

                <Link href="/"><div className="font-sora font-extrabold text-2xl text-white relative z-10">Agenda<span className="text-purple-soft">Go</span></div></Link>

                <div className="relative z-10">
                    <h2 className="font-sora text-[2rem] font-extrabold leading-[1.15] tracking-[-0.8px] text-white mb-5">Tu agenda,<br/><em className="not-italic bg-[linear-gradient(90deg,#A855F7,#C4B5FD)] bg-clip-text text-transparent">siempre disponible.</em></h2>
                    <p className="text-[0.9rem] text-muted leading-7 max-w-80">Gestiona citas, automatiza recordatorios por WhatsApp y lleva el control de tu negocio desde un solo lugar.</p>

                    <div className="feature-list mt-9 flex flex-col gap-3.5 ">
                        <div className="feature-pill flex items-center gap-3
                                        bg-[rgba(255,255,255,0.04)] border border-[rgba(147,51,234,0.18)] rounded-2.5
                                        py-3 px-4 font-black text-[0.83rem] text-lavender transition-colors duration-200
                                        hover:border-[rgba(168,85,247,0,35)]">
                        <div className="w-8 h-8 rounded-lg flex item-center justify-center text-[1rem] shrink-0 bg-[rgba(168,85,247,0.12)]">📅</div>
                        Agenda online con tu propio subdominio
                        </div>
                        <div className="feature-pill flex items-center gap-3
                                        bg-[rgba(255,255,255,0.04)] border border-[rgba(147,51,234,0.18)] rounded-2.5
                                        py-3 px-4 font-black text-[0.83rem] text-lavender transition-colors duration-200
                                        hover:border-[rgba(168,85,247,0,35)]">
                        <div className="w-8 h-8 rounded-lg flex item-center justify-center text-[1rem] shrink-0 bg-[rgba(52,211,153,0.10)]">💬</div>
                        Recordatorios automáticos por WhatsApp
                        </div>
                        <div className="feature-pill flex items-center gap-3
                                        bg-[rgba(255,255,255,0.04)] border border-[rgba(147,51,234,0.18)] rounded-2.5
                                        py-3 px-4 font-black text-[0.83rem] text-lavender transition-colors duration-200
                                        hover:border-[rgba(168,85,247,0,35)]">
                        <div className="w-8 h-8 rounded-lg flex item-center justify-center text-[1rem] shrink-0 bg-[rgba(96,165,250,0.10)]">📊</div>
                        Panel de control con métricas de tu negocio
                        </div>
                    </div>
                </div>
            <div className="relative z-1 font-[0.72rem] text-hint">© 2025 AgendaGo · Hecho en Ensenada, México 🇲🇽</div>
        </div>
    )
}
      