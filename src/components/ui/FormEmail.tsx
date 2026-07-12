"use client"

import Button from "@/src/components/ui/Button"
import Link from "next/link";
import { useState } from "react"

sessionStorage.clear();


export default function FormEmail() {
  const [email, setEmail] = useState(''); // Initialize email state with the value from sessionStorage or an empty string

  sessionStorage.setItem("prefillEmail", email) // Store the email in sessionStorage whenever it changes


  return (
    <div className="hero-form reveal mt-10 relative py-7 px-10 bg-shades-700 max-w-105 w-full rounded-3xl border border-shades-400">
        <label htmlFor="email" className="block text-[0.78rem] font-semibold text-lavender mb-1">
          Comienza gratis
        </label>
        <small className="block text-[0.72rem] text-muted mb-3.5">
          Agrega todos tus servicios en lista completa
        </small>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="text-[0.9rem] w-full mb-3.5 py-3 px-4 bg-shades-600 placeholder:text-muted border border-shades-400 rounded-lg text-white outline-none focus:ring-2 focus:ring-blue-500"
          type="email"
          placeholder="Ingresa tu dirección de correo"
          required
        />
        <Link href={'/auth'}>
          <Button
            className="w-full text-[0.9rem]"
            size={"large"}
            text={"Crear mi cuenta →"}
          />
          </Link>
    </div>
  )
}