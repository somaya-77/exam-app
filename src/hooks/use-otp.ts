'use client'
import { otpDefaultValues, otpFormValues, otpSchema } from "@/lib/schemas/otp.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export function useOTPHook() {
    const form = useForm<otpFormValues>({
        resolver: zodResolver(otpSchema),
        defaultValues: otpDefaultValues,
    });

    const onSubmit = (data: otpFormValues) => {
        // forgotPasswordMutation.mutate(data);
    };

    return {
        form, onSubmit
    }
}