'use client'
import Button from "@/src/components/ui/Button"
import "@/src/styles/forms.css"
import { useActionState, useState } from "react"
import { actions } from "@/src/actions"
import {type FormState} from "@/src/validations/auth"
import FormError from "./FormError"

type FormRegisterProps = {
setActiveTab: (tab: "login" | "register") => void;
}

const INITIAL_FORM_STATE: FormState = {
    success: false,
    message: undefined,
    data: {
        firstName: undefined,
        lastName: undefined,
        businessName: undefined,
        email: undefined,
        password: undefined,
    },
    zodErrors: null,
}


export default function FormRegister({ setActiveTab }: FormRegisterProps) {
    const [showPassword, setShowPassword] = useState(false);
    const [formState, formAction] = useActionState(actions.auth.registerUserAction, INITIAL_FORM_STATE);

    const prevEmail = sessionStorage.getItem("prefillEmail") || "";
    const [email, setEmail] = useState(prevEmail);

    return (
                <div className="block">
                    <div>
                        <div className="form-header">
                            <h1>Crea tu cuenta</h1>
                            <p>Empieza gratis. Sin tarjeta de crédito.</p>
                        </div>

                        <form action={formAction}>
                            <div className="field field-row">
                                <div>
                                    <label>Nombre</label>
                                    <div className="field-wrap">
                                        <span className="field-icon">👤</span>
                                        <input defaultValue={formState.data?.firstName} name="reg-firstName" type="text" placeholder="Ana" autoComplete="given-firstName" />
                                    </div>
                                    <FormError error={formState.zodErrors?.firstName} />
                                </div>
                                <div>
                                    <label>Apellido</label>
                                    <div className="field-wrap">
                                        <span className="field-icon">👤</span>
                                        <input defaultValue={formState.data?.lastName} name="reg-lastName" type="text" placeholder="García" autoComplete="family-firstName" />
                                    </div>
                                    <FormError error={formState.zodErrors?.lastName} />
                                </div>
                            </div>

                            <div className="field">
                                <label>Nombre de tu negocio</label>
                                <div className="field-wrap">
                                <span className="field-icon">🏪</span>
                                <input defaultValue={formState.data?.businessName} name="reg-bizName" type="text" placeholder="BarberPro Ensenada" />
                                </div>
                                <FormError error={formState.zodErrors?.businessName} />
                            </div>

                            <div className="field">
                                <label>Correo electrónico</label>
                                <div className="field-wrap">
                                    <span className="field-icon">✉️</span>
                                    <input defaultValue={email} onChange={(e) => setEmail(e.target.value)} name="reg-email" type="email" placeholder="ana@mibarberia.com" autoComplete="email" />
                                </div>
                                <FormError error={formState.zodErrors?.email} />
                            </div>

                            <div className="field">
                                <label>Contraseña</label>
                                <div className="field-wrap">
                                    <span className="field-icon">🔒</span>
                                    <input defaultValue={formState.data?.password} name="reg-password" type={showPassword ? "text" : "password"} placeholder="Mínimo 8 caracteres" autoComplete="new-password" />
                                    <button className="pw-toggle"  type="button" onClick={() => setShowPassword(!showPassword)}>
                                        {showPassword ? "🔒" : "👁"}
                                    </button>
                                </div>
                                <FormError error={formState.zodErrors?.password} />
                            </div>

                            <div className="terms-row">
                                <input type="checkbox" />
                                <label htmlFor="terms">
                                Acepto los <a href="#">Términos de uso</a> y la
                                <a href="#">Política de privacidad</a> de AgendaGo.
                                </label>
                            </div>

                            <Button className="btn-submit" type="submit" text="Crear cuenta gratis"/>
                        </form>


                        <div className="switch-link">
                            ¿Ya tienes cuenta? <button onClick={() => setActiveTab("login")}>Inicia sesión</button>
                        </div>
                    </div>
                </div>
    )
}
      