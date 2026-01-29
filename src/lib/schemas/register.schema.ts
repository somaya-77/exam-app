import { z } from "zod";
import { passwordSchema } from "./login.schema";
// import { isValidPhoneNumber } from "react-phone-number-input";

// import { isValidPhoneNumber } from 'libphonenumber-js';
export const registerSchema = z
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
            .email("Invalid email address"),
        phone: z
            .string()
            .min(4, "Phone number is too short")
            .max(20, "Phone number is too long"),
        password: passwordSchema,

        rePassword: z.string().min(1, "Please confirm your password"),
    })
    .refine((data) => data.password === data.rePassword, {
        message: "Passwords do not match",
        path: ["rePassword"], // Points the error to the rePassword field
    });

export const registerDefaultValues: RegisterFormValues = {
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    rePassword: "",
};


export type RegisterFormValues = z.infer<typeof registerSchema>;

