import { z } from "zod";
import { registerSchema } from "./register.schema";

export const forgotPasswordSchema = z
    .object({
        email: z
            .string()
            .email("Invalid email address"),
    })


export const forgotPasswordDefaultValues: ForgotPasswordFormValues = {
email: "",
};


export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;