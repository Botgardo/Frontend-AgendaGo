"use client"

import Button from "@/src/components/ui/Button"
import { FormEvent, useState } from "react"
import { useRouter } from "next/navigation"

export default function FormEmail() {
  const router = useRouter()
  const [email, setEmail] = useState("")

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    if (!isValid) return

    sessionStorage.setItem("prefillEmail", email)
    router.push(`/auth`)
  }

  return (
    <div className="hero-form reveal mt-10 relative py-7 px-10 bg-shades-700 max-w-105 w-full rounded-3xl border border-shades-400">
      <form onSubmit={handleSubmit}>
        <label htmlFor="email" className="block text-[0.78rem] font-semibold text-lavender mb-1">
          Comienza gratis
        </label>
        <small className="block text-[0.72rem] text-muted mb-3.5">
          Agrega todos tus servicios en lista completa
        </small>
        <input
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="text-[0.9rem] w-full mb-3.5 py-3 px-4 bg-shades-600 placeholder:text-muted border border-shades-400 rounded-lg text-white outline-none focus:ring-2 focus:ring-blue-500"
          type="email"
          placeholder="Ingresa tu dirección de correo"
          required
        />
        <Button
          type={"submit"}
          className="w-full text-[0.9rem]"
          size={"large"}
          text={"Crear mi cuenta →"}
        />
      </form>
    </div>
  )
}