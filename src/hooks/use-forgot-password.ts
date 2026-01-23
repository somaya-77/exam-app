'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForgotPasswordMutation } from "@/lib/query/AuthQuery";

import { forgotPasswordDefaultValues, ForgotPasswordFormValues, forgotPasswordSchema } from "@/lib/schemas/forgot-password.schema";

export default function useForgotPasswordHook() {
    const forgotPasswordMutation = useForgotPasswordMutation();

    const form = useForm<ForgotPasswordFormValues>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: forgotPasswordDefaultValues,
    });

    const onSubmit = (data: ForgotPasswordFormValues) => {
        // forgotPasswordMutation.mutate(data);
    };

    return {
        form, onSubmit
    }
}