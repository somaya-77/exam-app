'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginDefaultValues, loginFormValues, loginSchema } from "@/lib/schemas/login.schema";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useLoginHook() {
    // state
const s = useSession()
console.log("s",s)
    // navigation
    const router = useRouter()

    const form = useForm<loginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: loginDefaultValues,
    });

    const onSubmit = async (data: loginFormValues) => {
        const { email, password } = data;

        try {
            const response = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });
            if (response?.status === 200) {
                toast.success("Login successful!", {
                    duration: 2000,
                    onAutoClose: () => {
                        router.push("/");
                    }
                });
            } else {
                toast.error(response?.error);
            }
        } catch (err) {
            console.error("Unexpected error:", err);
        }
    };


    return {
        form,
        onSubmit,
    }
}