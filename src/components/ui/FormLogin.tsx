import "@/src/styles/buttons.css"
import { useState } from "react";


type FormLoginProps = {
setActiveTab: (tab: "login" | "register") => void;
}

export default function FormLogin({ setActiveTab }: FormLoginProps) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showForgotPanel, setShowForgotPanel] = useState(false);

    

    return (
                        <div className="block" id="view-login">
                            <div className=" mb-7">
                            <h1 className="font-sora text-[1.55rem] font-bold
                                            text-primary tracking-[-0.5px] mb-1">Bienvenido de vuelta</h1>
                            <p className="text-[0.83rem] text-muted tracking-[1.6]">Accede a tu panel de AgendaGo.</p>
                            </div>
        
                            <div className="mb-4.5">
                                <label className="block text-[0.75rem] font-semibold text-lavender mb-2 tracking-[0.2px]">Correo electrónico</label>
                                <div className=" relative">
                                    <span className="absolute left-3.25 top-1/2 -translate-y-1/2 text-[0.95rem] pointer-events-none opacity-60">✉️</span>
                                    <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3.5 py-2 pl-10
                                                      bg-[#1A1630] border border-[rgba(147,51,234,0.2)] rounded-lg
                                                      text-primary text-[0.875rem] outline-none transition-[border-color,box-shadow] duration-200
                                                      placeholder:text-hint
                                                      focus:border-[rgba(168,85,247,0.6)]
                                                      focus:shadow-[0_0_0_3px_rgba(147,51,234,0.12)] " type="email" id="login-email" placeholder="tu@correo.com" autoComplete="email" />
                                </div>
                                <div className=" border-red-600 text-[0.7rem] mt-1 hidden" id="login-email-err">Ingresa un correo válido.</div>
                            </div>
                            <div className="mb-4.5">
                                <label className="block text-[0.75rem] font-semibold text-lavender mb-2 tracking-[0.2px]">Contraseña</label>
                                <div className=" relative">
                                    <span  className=" absolute left-3.25 top-1/2 -translate-y-1/2 text-[0.95rem] pointer-events-none opacity-60">🔒</span>
                                    <input value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3.5 py-2 pl-10
                                                      bg-[#1A1630] border border-[rgba(147,51,234,0.2)] rounded-lg
                                                      text-primary text-[0.875rem] outline-none transition-[border-color,box-shadow] duration-200
                                                      placeholder:text-hint
                                                      focus:border-[rgba(168,85,247,0.6)]
                                                      focus:shadow-[0_0_0_3px_rgba(147,51,234,0.12)] " type={showPassword ? "text" : "password"} id="login-pw" placeholder="Tu contraseña" autoComplete="current-password" />
                                    <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-muted text-[0.9rem] p-1 transition-colors duration-200 hover:text-lavender" type="button" onClick={() => setShowPassword(!showPassword)}>
                                        {showPassword ? "🔒" : "👁"}
                                    </button>
                                </div>
                                <div className=" border-red-600 text-[0.7rem] mt-1 hidden" id="login-pw-err">Ingresa tu contraseña.</div>
                            </div>
        
                            <div className=" flex items-center justify-between mb-5.5">
                                <div className="hidden remember-row  items-center gap-2">
                                    <input className="accent-soft cursor-pointer" type="checkbox" id="remember" />
                                    <label className="text-[0.78rem] text-muted cursor-pointer" htmlFor="remember">Recordarme</label>
                                </div>
                                <a href="#" className=" no-underline hover:underline text-[0.78rem] text-lavender font-medium" >¿Olvidaste tu contraseña?</a>
                            </div>
        
                            <button className="btn-submit" id="btn-login" >Iniciar sesión</button>
        
                            <div className="switch-link mt-6 text-center text-[0.8rem] text-muted">
                            ¿No tienes cuenta? <button onClick={() => setActiveTab("register")} className="bg-transparent border-none cursor-pointer
                                                                  text-lavender font-semibold text-[0.8rem] underline p-0 hover:text-purple-soft">Crear cuenta gratis</button>
                            </div>
        
                            {/* <!-- Forgot password inline --> */}
                            <div id="forgot-panel" className="hidden mt-5 p-4.5 bg-[rgba(147,51,234,0.07)] border border-[rgba(147,51,234,0.2)] rounded-lg">
                                <p className="text-[0.8rem] text-muted mb-3">
                                    Te enviaremos un enlace para restablecer tu contraseña.
                                </p>
                                <div className="relative mb-2-5">
                                    <span className=" absolute left-3.25 top-1/2 -translate-y-1/2 text-[0.95rem] pointer-events-none opacity-60">✉️</span>
                                    <input className="w-full p-[10px_14px_10px_38px] bg-[#1A1630] border border-[rgba(147,51,234,0.2)] rounded-2 text-primary text-[0.875rem] outline-none" type="email" id="forgot-email" placeholder="tu@correo.com"/>
                                </div>
                                <button className="w-full p-2.5 bg-purple-bright text-white border-none rounded-lg font-semibold cursor-pointer text-[0.85rem]">Enviar enlace</button>
                                <button className="btn-cancel w-full p-1.5 bg-transparent border-none text-muted cursor-pointer text-[0.78rem] mt-2">Cancelar</button>
                            </div>
                        </div>
        
    )
}