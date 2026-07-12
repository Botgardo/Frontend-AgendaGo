"use server";

import { z } from "zod";

import {
    CitaSchema,
    ClienteSchema,
    VentaSchema,
    type FormStateCita,
    type FormStateCliente,
    type FormStateVenta,
} from "@/src/validations/dashboard";

// ============================================================
// Helper para simular latencia de red / DB
// ============================================================
function sleep(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// ============================================================
// CITAS
// ============================================================
export async function newAppointmentAction(
    prevState: FormStateCita,
    formData: FormData
): Promise<FormStateCita> {
    const fields = {
        cliente: formData.get("cliente") as string,
        descripcion: formData.get("descripcion") as string,
        hora: formData.get("hora") as string,
        fecha: formData.get("fecha") as string,
        costo: formData.get("costo") as string,
    };

    const validatedFields = CitaSchema.safeParse(fields);

    if (!validatedFields.success) {
        const flattenedErrors = z.flattenError(validatedFields.error);

        console.log("Validation errors:", flattenedErrors.fieldErrors);

        return {
            success: false,
            message: "Error de validación",
            data: fields,
            zodErrors: flattenedErrors.fieldErrors
        };
    }


    console.log("Nueva cita creada:", validatedFields.data);

    return {
        success: true,
        message: "Cita creada correctamente",
        data: {
            identifier: crypto.randomUUID(),
            ...validatedFields.data,
        },
        zodErrors: null,
    };
}

// ============================================================
// CLIENTES
// ============================================================
export async function newClientAction(
    prevState: FormStateCliente,
    formData: FormData
): Promise<FormStateCliente> {
    console.log("Hello from newClientAction");

    const fields = {
        cliente: formData.get("cliente") as string,
        numero: formData.get("numero") as string,
        email: formData.get("email") as string,
        // direccion: formData.get("Direccion") as string,
    };

    const validatedFields = ClienteSchema.safeParse(fields);

    if (!validatedFields.success) {
        const flattenedErrors = z.flattenError(validatedFields.error);

        console.log("Validation errors:", flattenedErrors.fieldErrors);

        return {
            success: false,
            message: "Error de validación",
            data: fields,
            zodErrors: flattenedErrors.fieldErrors
        };
    }


    console.log("Nuevo cliente creado:", validatedFields.data);

    return {
        success: true,
        message: "Cliente creado correctamente",
        data: {
            identifier: crypto.randomUUID(),
            ...validatedFields.data,
        },
        zodErrors: null,
    };
}

// ============================================================
// VENTAS
// ============================================================
export async function newSaleAction(
    prevState: FormStateVenta,
    formData: FormData
): Promise<FormStateVenta> {
    console.log("Hello from newSaleAction")

    const fields = {
        cliente: formData.get("cliente") as string,
        // producto: formData.get("producto") as string,
        concepto: formData.get("concepto") as string,
        monto: formData.get("monto") as string,
        fecha: formData.get("fecha") as string,
        // estado: formData.get("estado") as string,
    };

    const validatedFields = VentaSchema.safeParse(fields);

    if (!validatedFields.success) {
        const flattenedErrors = z.flattenError(validatedFields.error);

        console.log("Validation errors:", flattenedErrors.fieldErrors);

        return {
            success: false,
            message: "Error de validación",
            data: fields,
            zodErrors: flattenedErrors.fieldErrors
        };
    }


    console.log("Nueva venta creada:", validatedFields.data);

    return {
        success: true,
        message: "Venta creada correctamente",
        data: {
            identifier: crypto.randomUUID(),
            ...validatedFields.data,
        },
        zodErrors: null,
    };
}