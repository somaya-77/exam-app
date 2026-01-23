'use client'

import useLoginHook from "@/hooks/use-login";
import { loginInputs } from "@/lib/constance/constance";
import AuthForm from "@/components/organism/AuthForm";
import { loginFormValues } from "@/lib/schemas/login.schema";

export default function LoginForm() {

    const { form, onSubmit } = useLoginHook()

    return (
        <AuthForm<loginFormValues> title="login" data={loginInputs} titleBtn="login" handleSubmit={form.handleSubmit(onSubmit)} path="/forgot-password" form={form} titleLinkPage="Forgot your password?"/>
    )
}