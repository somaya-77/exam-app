'use client'

import { registerInputs } from "@/lib/constance/constance";
import useRegisterHook from "@/hooks/use-register";
import AuthForm from "@/components/templates/AuthForm";
import { RegisterFormValues } from "@/lib/schemas/register.schema";

export default function RegisterForm() {
    const { form, onSubmit } = useRegisterHook()

    return (
        <AuthForm<RegisterFormValues> title="Create Account" data={registerInputs} titleBtn="Create Account" handleSubmit={form.handleSubmit(onSubmit)}  form={form} path=""/>
    )
}


