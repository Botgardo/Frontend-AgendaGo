'use client'

import { useActionState, useEffect } from "react";
import { type ActionState } from "@/src/validations/dashboard"
import FormError from "./FormError";

type FormNewCreateProps<State extends ActionState> = {
    campos: string[];
    onClose: () => void;
    initialState: State;
    action: (prevState: any, formData: FormData) => Promise<any>;
}

export default function FormNewCreate<State extends ActionState>({
    campos,
    onClose,
    initialState,
    action,
}: FormNewCreateProps<State>) {
    const [formState, formAction] = useActionState(action, initialState);

    useEffect(() => {
        if (formState.success) {
            onClose();
        }
    }, [formState.success, onClose]);

    return (
        <div className="absolute top-0 left-1/2 bg-shades-500 p-10 translate-x-[-50%] rounded-2xl" >
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <h2 className="mb-3 text-primary-100 text-2xl">Nuevo registro</h2>

                <form action={formAction} className="flex flex-col gap-3">
                    {campos.map((campo, index) => {
                        const key = campo.toLowerCase(); // "Fecha" -> "fecha", coincide con zodErrors/data
                        const fieldError = formState.zodErrors?.[key as keyof typeof formState.zodErrors];
                        const fieldValue = formState.data?.[key as keyof typeof formState.data] ?? "";


                        if (campo === "fecha") {
                            return (
                                <div key={index} className="mb-1">
                                    <label className="block text-[0.75rem] font-semibold text-lavender mb-2 tracking-[0.2px]">Ingresa la fecha</label>
                                    <input defaultValue={fieldValue} name={campo} type="date" required className="w-full px-3.5 py-2 pl-10 bg-[#1A1630] border border-[rgba(147,51,234,0.2)] rounded-lg text-primary text-[0.875rem] outline-none focus:border-[rgba(168,85,247,0.6)] focus:shadow-[0_0_0_3px_rgba(147,51,234,0.12)]" />
                                    <FormError error={fieldError} />
                                </div>
                            );
                        }

                        if (campo === "hora") {
                            return (
                                <div key={index} className="mb-1">
                                    <label className="block text-[0.75rem] font-semibold text-lavender mb-1 tracking-[0.2px]">Ingresa la hora</label>
                                    <input defaultValue={fieldValue} name={campo} type="time" required className="w-full px-3.5 py-2 pl-10 bg-[#1A1630] border border-[rgba(147,51,234,0.2)] rounded-lg text-primary text-[0.875rem] outline-none focus:border-[rgba(168,85,247,0.6)] focus:shadow-[0_0_0_3px_rgba(147,51,234,0.12)]" />
                                    <FormError error={fieldError} />
                                </div>
                            );
                        }

                        return (
                            <div key={index} className="mb-1">
                                <label className="block text-[0.75rem] font-semibold text-lavender mb-1 tracking-[0.2px]">{campo}</label>
                                <input defaultValue={fieldValue} name={campo} placeholder={`Ingresa ${campo.toLowerCase()}`} required className="w-full px-3.5 py-2 pl-10 bg-[#1A1630] border border-[rgba(147,51,234,0.2)] rounded-lg text-primary text-[0.875rem] outline-none focus:border-[rgba(168,85,247,0.6)] focus:shadow-[0_0_0_3px_rgba(147,51,234,0.12)]" />
                                <FormError error={fieldError} />
                            </div>

                        );
                    })}

                    <div className="flex gap-2 justify-end">
                        <button type="button" onClick={() => onClose()} className="btn-secondary">
                            Cancelar
                        </button>
                        <button type="submit" className="btn-pill">
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}