'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreatePasswordMutation } from "@/lib/query/AuthQuery";
import { createPasswordDefaultValues, createPasswordFormValues, createPasswordSchema } from "@/lib/schemas/create-password.schema";


export default function useCreatePasswordHook() {

    const createPasswordMutation = useCreatePasswordMutation();
    const form = useForm<createPasswordFormValues>({
        resolver: zodResolver(createPasswordSchema),
        defaultValues: createPasswordDefaultValues,
    });

    const onSubmit = (data: createPasswordFormValues) => {
        createPasswordMutation.mutate(data);
    };

    return {
        form, onSubmit
    }
}