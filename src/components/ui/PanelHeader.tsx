

export default function PanelHeader() {
    return (
        <header className="topbar">
            {/* <div className="search">
                <svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" /><path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
                <input id="globalSearch" type="text" placeholder="Buscar cliente, cita o servicio…" />
            </div> */}
            <div className="topbar-spacer"></div>
            {/* <button className="icon-btn" title="Mensajes">
                <svg viewBox="0 0 24 24" fill="none"><path d="M4 5h16v11H8l-4 4V5z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
            </button>
            <button className="icon-btn" title="Notificaciones">
                <svg viewBox="0 0 24 24" fill="none"><path d="M6 10a6 6 0 1112 0c0 4 1.5 5.5 1.5 5.5H4.5S6 14 6 10z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="M10 19a2 2 0 004 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
                <span className="dot"></span>
            </button> */}
            <div className="profile-chip">
                <div className="av">ME</div>
                <div className="who"><div className="name">Marisol Edwards</div><div className="role">Gerente</div></div>
            </div>
        </header>
    );
}