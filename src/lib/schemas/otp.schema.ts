import { z } from "zod";

export const otpSchema = z
    .object({
        email: z
            .string()
            .email("Invalid email address"),
    })


export const otpDefaultValues: otpFormValues = {
email: "",
};


export type otpFormValues = z.infer<typeof otpSchema>;