import { z } from "zod";

// ============================================================
// Estado genérico para Server Actions
// ============================================================
export type ActionState = {
    success: boolean;
    message?: string;
    data?: Record<string, unknown>;
    zodErrors?: unknown;
};

// ============================================================
// CITAS
// ============================================================
export const CitaSchema = z.object({
    identifier: z.string().optional(),
    cliente: z
        .string()
        .min(1, "El cliente es requerido")
        .max(100, "El nombre del cliente es muy largo"),
    descripcion: z
        .string()
        .min(1, "La descripción es requerida")
        .max(255, "La descripción es muy larga"),
    hora: z
        .string()
        .min(1, "La hora es requerida")
        .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Formato de hora inválido (HH:MM)"),
    fecha: z
        .string()
        .min(1, "La fecha es requerida")
        .refine((val) => !isNaN(Date.parse(val)), "Fecha inválida"),
    costo: z
        .string()
        .min(1, "El costo es requerido")
        .refine((val) => !isNaN(Number(val)) && Number(val) >= 0, "El costo debe ser un número válido"),
});

export type CitaInput = z.infer<typeof CitaSchema>;

export type FormStateCita = {
    success?: boolean;
    message?: string;
    data?: {
        identifier?: string;
        cliente?: string;
        descripcion?: string;
        hora?: string;
        fecha?: string;
        costo?: string;
    };
    zodErrors?: {
        identifier?: string[];
        cliente?: string[];
        descripcion?: string[];
        hora?: string[];
        fecha?: string[];
        costo?: string[];
    } | null;
};

// ============================================================
// CLIENTE
// ============================================================
export const ClienteSchema = z.object({
    identifier: z.string().optional(),
    cliente: z
        .string()
        .min(1, "El nombre es requerido")
        .max(100, "El nombre es muy largo"),
    numero: z
        .string()
        .min(10, "El teléfono debe tener al menos 10 dígitos")
        .max(15, "El teléfono es muy largo")
        .regex(/^[0-9+\-\s()]+$/, "Formato de teléfono inválido"),
    email: z.email("Correo electrónico inválido"),
    direccion: z
        .string()
        .max(255, "La dirección es muy larga")
        .optional()
        .or(z.literal(""))
        .optional(),
});

export type ClienteInputValues = z.infer<typeof ClienteSchema>;

export type FormStateCliente = {
    success?: boolean;
    message?: string;
    data?: {
        identifier?: string;
        cliente?: string;
        numero?: string;
        email?: string;
        direccion?: string;
    };
    zodErrors?: {
        identifier?: string[];
        cliente?: string[];
        numero?: string[];
        email?: string[];
        direccion?: string[];
    } | null;
};

// ============================================================
// VENTAS
// ============================================================
export const VentaSchema = z.object({
    identifier: z.string().optional(),
    cliente: z
        .string()
        .min(1, "El cliente es requerido")
        .max(100, "El nombre del cliente es muy largo"),
    producto: z
        .string()
        .min(1, "El producto/servicio es requerido")
        .max(150, "El nombre del producto es muy largo")
        .optional(),
    concepto: z.
        string()
        .min(5, "Describe la venta")
        .max(100, "La descripcion debe ser maximo de 100 caracteres"),
    monto: z
        .string()
        .min(1, "El monto es requerido")
        .refine((val) => !isNaN(Number(val)) && Number(val) > 0, "El monto debe ser un número mayor a 0"),
    fecha: z
        .string()
        .min(1, "La fecha es requerida")
        .refine((val) => !isNaN(Date.parse(val)), "Fecha inválida"),
    estado: z
        .enum(["pendiente", "pagado", "cancelado"], "Estado inválido")
        .optional(),
});

export type VentaInput = z.infer<typeof VentaSchema>;

export type FormStateVenta = {
    success?: boolean;
    message?: string;
    data?: {
        identifier?: string;
        cliente?: string;
        producto?: string;
        concepto?: string;
        monto?: string;
        fecha?: string;
        estado?: string;
    };
    zodErrors?: {
        identifier?: string[];
        cliente?: string[];
        producto?: string[];
        concepto?: string[];
        monto?: string[];
        fecha?: string[];
        estado?: string[];
    } | null;
};