import Button from "@/src/components/ui/Button"
import Link from "next/link"

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-18 py-5 flex justify-between items-center bg-purple-nav border-b border-purple-nav2">

        <div className="text-logo cursor-pointer font-sora font-extrabold tracking-tighter">
            Agenda<span className="text-purple-bright">Go</span>
        </div>
        <Link href="/auth">
            <Button className="" text={"Comenzar gratis"}/>
        </Link>
        </nav>

    )
}
      