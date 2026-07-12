import { z } from "zod";

//Esquema para validar el formulario de inicio de sesión

export const SigninFormSchema = z.object({
  email: z
    .string()
    .min(3, "Tu nombre de usuario debe de tener minimo 3 caracteres"),
  password: z
    .string()
    .min(6, "La contraseña debe ser de minimo 6 caracteres")
    .max(100, "La contraseña debe ser menor a 100 caracteres"),
});

//Esquema para validar el formulario de registro

export const SignupFormSchema = z.object({
  firstName: z
    .string()
    .min(2, "El nombre debe contener minimo dos caracteres")
    .max(100, "El nombre debe contener menos de 100 caracteres"),
  lastName: z
    .string()
    .min(2, "El apellido debe contener minimo 2 caracteres")
    .max(100, "El apellido de contener menos de 100 caracteres"),
  businessName: z
    .string()
    .min(2, "El negocio debe de tener minimo 2 caracteres")
    .max(100, "El negocio debe contener menos de 100 caracteres"),
  email: z.email("Por favor ingresa una direccion de correo valida"),
  password: z
    .string()
    .min(6, "La contraseña debe tener minimo 6 caracteres")
    .max(100, "La contraseña debe tener menos de 100 caracteres"),
});

//Tipos de datos para los formularios de inicio de sesión y registro

export type SigninFormValues = z.infer<typeof SigninFormSchema>;
export type SignupFormValues = z.infer<typeof SignupFormSchema>;

//tipos de datos para el estado del formulario

export type FormState = {
  success?: boolean;
  message?: string;
  data?: {
    identifier?: string;
    firstName?: string;
    lastName?: string;
    businessName?: string;
    email?: string;
    password?: string;
  };
  zodErrors?: {
    identifier?: string[];
    firstName?: string[];
    lastName?: string[];
    businessName?: string[];
    email?: string[];
    password?: string[];
  } | null;
};