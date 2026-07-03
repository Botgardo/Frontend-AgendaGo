'use client'
import Button from "@/src/components/ui/Button"
import "@/src/styles/forms.css"
import { useEffect, useState } from "react"

type FormRegisterProps = {
setActiveTab: (tab: "login" | "register") => void;
}

export default function FormRegister({ setActiveTab }: FormRegisterProps) {
    const [firstName, setName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [bussines, setBussines] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
      const prefill = sessionStorage.getItem("prefillEmail")
      if (prefill) {
        setEmail(prefill)
        sessionStorage.removeItem("prefillEmail") // ← opcional: se consume una sola vez
      }
    }, [])



    return (
                <div className="block" id="view-register">
                    <div id="register-form-content">
                        <div className="form-header">
                            <h1>Crea tu cuenta</h1>
                            <p>Empieza gratis. Sin tarjeta de crédito.</p>
                        </div>

                        <div className="field field-row">
                            <div>
                                <label>Nombre</label>
                                <div className="field-wrap">
                                    <span className="field-icon">👤</span>
                                    <input value={firstName} onChange={(e) => setName(e.target.value)} type="text" id="reg-firstName" placeholder="Ana" autoComplete="given-firstName" />
                                </div>
                                <div className="field-err" id="reg-firstName-err">Ingresa tu nombre.</div>
                            </div>
                            <div>
                                <label>Apellido</label>
                                <div className="field-wrap">
                                    <span className="field-icon">👤</span>
                                    <input value={lastName} onChange={(e) => setLastName(e.target.value)} type="text" id="reg-last" placeholder="García" autoComplete="family-firstName" />
                                </div>
                                <div className="field-err" id="reg-last-err">Ingresa tu apellido.</div>
                            </div>
                        </div>

                        <div className="field">
                            <label>Nombre de tu negocio</label>
                            <div className="field-wrap">
                            <span className="field-icon">🏪</span>
                            <input value={bussines} onChange={(e) => setBussines(e.target.value)} type="text" id="reg-biz" placeholder="BarberPro Ensenada" />
                            </div>
                            <div className="field-err" id="reg-biz-err">Ingresa el nombre de tu negocio.</div>
                        </div>

                        <div className="field">
                            <label>Correo electrónico</label>
                            <div className="field-wrap">
                                <span className="field-icon">✉️</span>
                                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" id="reg-email" placeholder="ana@mibarberia.com" autoComplete="email" />
                            </div>
                            <div className="field-err" id="reg-email-err">Ingresa un correo válido.</div>
                        </div>

                        <div className="field">
                            <label>Contraseña</label>
                            <div className="field-wrap">
                                <span className="field-icon">🔒</span>
                                <input value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? "text" : "password"} id="reg-pw" placeholder="Mínimo 8 caracteres" autoComplete="new-password" />
                                <button className="pw-toggle"  type="button" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? "🔒" : "👁"}
                                </button>
                            </div>
                            <div className="pw-strength" id="pw-strength">
                                <div className="strength-bar">
                                    <div className="strength-seg" id="s1"></div>
                                    <div className="strength-seg" id="s2"></div>
                                    <div className="strength-seg" id="s3"></div>
                                    <div className="strength-seg" id="s4"></div>
                                </div>
                                <div className="strength-label" id="strength-label"></div>
                            </div>
                            <div className="field-err" id="reg-pw-err">Mínimo 8 caracteres.</div>
                        </div>

                        <div className="terms-row">
                            <input type="checkbox" id="terms" />
                            <label htmlFor="terms">
                            Acepto los <a href="#">Términos de uso</a> y la
                            <a href="#">Política de privacidad</a> de AgendaGo.
                            </label>
                        </div>

                        <Button className="btn-submit" text="Crear cuenta gratis"/>

                        <div className="switch-link">
                            ¿Ya tienes cuenta? <button onClick={() => setActiveTab("login")}>Inicia sesión</button>
                        </div>
                    </div>
                </div>
    )
}
      