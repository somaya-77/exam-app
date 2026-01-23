import { z } from "zod";

export const createPasswordSchema = z
    .object({
        password: z
            .string()
            .min(8, "Password must be at least 8 characters"),

        rePassword: z
            .string(),
    })
    .refine((data) => data.password === data.rePassword, {
        message: "Passwords do not match",
        path: ["rePassword"],
    });

export const createPasswordDefaultValues: createPasswordFormValues = {
    password: "",
    rePassword: "",
};


export type createPasswordFormValues = z.infer<typeof createPasswordSchema>;

