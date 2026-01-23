'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLoginMutation } from "@/lib/query/AuthQuery";
import { loginDefaultValues, loginFormValues, loginSchema } from "@/lib/schemas/login.schema";

export default function useLoginHook() {
    const loginMutation = useLoginMutation();
    
    const form = useForm<loginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: loginDefaultValues,
    });

    const onSubmit = (data: loginFormValues) => {
        loginMutation.mutate(data);
    };

    return {
        form,
        onSubmit,
    }
}