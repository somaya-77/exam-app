import { z } from "zod";
export const profileSchema = z
    .object({
        firstName: z
            .string()
            .min(2, "First name must be at least 2 characters"),

        lastName: z
            .string()
            .min(2, "Last name must be at least 2 characters"),

        username: z
            .string()
            .min(3, "Username must be at least 3 characters"),

        email: z
            .string()
            .email("Invalid email address"),
        phone: z
            .string()
            .regex(/^\+201[0125][0-9]{8}$/, "Invalid Egyptian phone number"),
    })

export const profileDefaultValues: ProfileFormValues = {
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    phone: "",
};


export type ProfileFormValues = z.infer<typeof profileSchema>;

