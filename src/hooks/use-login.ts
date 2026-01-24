'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginDefaultValues, loginFormValues, loginSchema } from "@/lib/schemas/login.schema";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useLoginHook() {

    const session = useSession();
    console.log("session in useLogin =", session);
    // navigation
    const router = useRouter()

    const form = useForm<loginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: loginDefaultValues,
    });
    console.log("errors", form.formState.errors);

    const onSubmit = async (data: loginFormValues) => {
        const { email, password } = data;

        try {
            const response = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });
            console.log("response from signIn =", response);
            if (response?.status === 200) {
                console.log("Login successful!", response);
                toast.success("Login successful!", {
                    duration: 2000,
                    onAutoClose: () => {
                        router.push("/");
                    }
                });
            } else {
                console.log("Login failed:", response?.error);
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