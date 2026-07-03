
type TabSwitcherProps = {
    activeTab: "login" | "register";
    setActiveTab: (tab: "login" | "register") => void;
};

export default function TabSwitcher({ activeTab, setActiveTab }: TabSwitcherProps) {
    return (
                <div className="flex bg-card border border-[rgba(147,51,234,0.2)] rounded-[10px] p-1 mb-8">
                    <button 
                        className={`flex-1 py-2.25 font-inter text-[0.85rem] font-semibold border-none rounded-[7px] cursor-pointer transition-[background,color] duration-200 ${activeTab === "login" ? "bg-purple-bright text-white shadow-[0_2px_12px_rgba(147,51,234,0.35)]" : "bg-transparent text-muted"}`}
                        onClick={() => setActiveTab("login")}
                    >
                        Login
                    </button>
                    <button 
                        className={`flex-1 py-2.25 font-inter text-[0.85rem] font-semibold border-none rounded-[7px] cursor-pointer transition-[background,color] duration-200 ${activeTab === "register" ? "bg-purple-bright text-white shadow-[0_2px_12px_rgba(147,51,234,0.35)]" : "bg-transparent text-muted"}`}
                        onClick={() => setActiveTab("register")}
                    >
                        Register
                    </button>
                </div>
    )
}
      