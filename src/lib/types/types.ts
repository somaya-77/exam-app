import { FieldValues, UseFormReturn } from "react-hook-form";

export type Status = "default" | "error" | "disabled";


export type Subject = {
    _id: string
    name: string
};

export interface PlatformData {
    id: number;
    icon: React.ReactNode;
    title: string;
    description: string;
};

export interface Data {
    id: number;
    label: string;
    placeholder?: string | undefined;
    type: string;
    name: string;
}

export interface AuthFormProps<T extends FieldValues> {
    title: "Login" | "Create Account" | "Create a New Password" | "Forgot Password" | "Verify OTP";
    data: Data[];
    titleBtn: string;
    handleSubmit: (e?: React.BaseSyntheticEvent) => void;
    path: string;
    form: UseFormReturn<T>;
    titleLinkPage?: string;
    description?: string;
    icon?: boolean;
}

