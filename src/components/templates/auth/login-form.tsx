'use client'

import {AuthForm} from "@/components";
import {useLoginHook} from "@/hooks/use-login";
import { loginInputs } from "@/lib/constance/constance";
import { loginFormValues } from "@/lib/schemas/login.schema";

export default function LoginForm() {
    const { form, onSubmit } = useLoginHook()

    return (
        <AuthForm<loginFormValues> title="Login" data={loginInputs} titleBtn="login" handleSubmit={form.handleSubmit(onSubmit)} path="/forgot-password" form={form} titleLinkPage="Forgot your password?"/>
    )
}