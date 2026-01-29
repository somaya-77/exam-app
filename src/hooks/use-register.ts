'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerDefaultValues, RegisterFormValues, registerSchema } from "@/lib/schemas/register.schema";
import { toLocalEgyptianPhone } from "@/lib/utils";
import { useRegisterMutation } from "@/lib/query/AuthQuery";

export default function useRegisterHook() {
    const registerMutation = useRegisterMutation();
    
    const form = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: registerDefaultValues,
    });

    const onSubmit = (data: RegisterFormValues) => {

        const payload = {
            ...data,
            // phone: toLocalEgyptianPhone(data.phone),
        };
        registerMutation.mutate(payload);
        
    };

    return {
        form, onSubmit
    }
}