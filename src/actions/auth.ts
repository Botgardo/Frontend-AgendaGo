"use server"
import { SignupFormSchema, SigninFormSchema, type FormState } from "@/src/validations/auth"
import { z } from "zod";
import { redirect } from "next/navigation";


export async function loginUserAction(prevState: FormState, formData: FormData): Promise<FormState> {
    console.log("Hello from loginUserAction");

    const fields = {
        email: formData.get("email") as string,
        password: formData.get("password") as string,
    }

    const validatedFields = SigninFormSchema.safeParse(fields);

    if (!validatedFields.success) {
        const flattenedErrors = z.flattenError(validatedFields.error);

        console.log("Validation errors:", flattenedErrors.fieldErrors);

        return {
            success: false,
            message: "Validation failed",
            data: fields,
            zodErrors: flattenedErrors.fieldErrors,
        };
    }
    // const response = await loginUserService(validatedFields);

    // if(!response || response.error){
    //     return{
    //         success: false,
    //         message: "Login error",
    //         zodErrors: null,
    //         data: fields
    //     }
    // }

    redirect('/dashboard')
}

export async function registerUserAction(prevState: FormState, formData: FormData): Promise<FormState> {
    console.log("Hello from registerUserAction");

    const fields = {
        firstName: formData.get("reg-firstName") as string,
        lastName: formData.get("reg-lastName") as string,
        businessName: formData.get("reg-bizName") as string,
        email: formData.get("reg-email") as string,
        password: formData.get("reg-password") as string,
    }

    const validatedFields = SignupFormSchema.safeParse(fields);

    if (!validatedFields.success) {
        const flattenedErrors = z.flattenError(validatedFields.error);

        console.log("Validation errors:", flattenedErrors.fieldErrors);

        return {
            success: false,
            message: "Validation failed",
            data: fields,
            zodErrors: flattenedErrors.fieldErrors,
        };
    }

    // const response = await registerUserService(validatedFields);

    // if(!response || response.error){
    //     return{
    //         success: false,
    //         message: "Registration error",
    //         zodErrors: null,
    //         data: fields
    //     }
    // }

    redirect('/dashboard')
}

const API_BASE_URL = "https://webhook.site/1532d1fa-3ed5-4f79-8d60-57f9cc946570"

export async function registerUserService(userData: object) {

    try {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        })

        const data = await response.json()
        console.log(data)
        return data
    } catch (error) {
        console.error('Error registering user:', error)
        throw error
    }

}

export async function loginUserService(userData: object) {

    try {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        })

        const data = await response.json()
        console.log(data)
        return data
    } catch (error) {
        console.error('Error login user:', error)
        throw error
    }

}