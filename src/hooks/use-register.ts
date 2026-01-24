'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRegisterMutation } from "@/lib/query/AuthQuery";
import { registerDefaultValues, RegisterFormValues, registerSchema } from "@/lib/schemas/register.schema";
import { toLocalEgyptianPhone } from "@/lib/utils";

export default function useRegisterHook() {
    const registerMutation = useRegisterMutation();

    const form = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: registerDefaultValues,
    });

    const onSubmit = (data: RegisterFormValues) => {

        const payload = {
    ...data,
    phone: toLocalEgyptianPhone(data.phone),
  };


        console.log("register")
        registerMutation.mutate(payload);

        console.log("register data", payload)
    };

    return {
        form, onSubmit
    }
}