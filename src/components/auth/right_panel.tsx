'use client'

import Button from "@/src/components/ui/Button"
import { useState } from 'react';
import FormRegister from "../ui/FormRegister"
import FormLogin from "../ui/FormLogin"
import TabSwitcher from "../ui/TabSwitcher"

export default function RightPanel() {
    const [activeTab, setActiveTab] = useState<"login" | "register">("register")
    return (
        <div className="flex items-center justify-center
                        py-10 px-8 bg-dark relative overflow-hidden

                        before:content-[''] before:absolute before:-bottom-20 before:-right-20
                        before:w-80 before:h-80 rounded-1/2 
                        bg-radial-[circle,rgba(107,33,168,0.12)_0%,transparent_70%]
                        before:pointer-events-none">

            <div className="w-full max-w-100 relative z-10">

                {/* <!-- TAB SWITCHER --> */}
                <TabSwitcher activeTab={activeTab} setActiveTab={setActiveTab} />
                {/* <!-- ══ LOGIN ══ --> */}
                {activeTab === "login" && <FormLogin setActiveTab={setActiveTab} />}
                {/* <!-- ══ REGISTER ══ --> */}
                {activeTab === "register" && <FormRegister setActiveTab={setActiveTab} />}
            </div>
        </div>
    )
}
      