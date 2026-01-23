'use client'

import AuthForm from "@/components/organism/AuthForm"
import useForgotPasswordHook from "@/hooks/use-forgot-password"
import { forgotPasswordInputs } from "@/lib/constance/constance"
import { ForgotPasswordFormValues } from "@/lib/schemas/forgot-password.schema"

export default function ForgotPasswordForm () {
    const { form, onSubmit } = useForgotPasswordHook()

    return (
        <AuthForm<ForgotPasswordFormValues> title="forgot password" data={forgotPasswordInputs} titleBtn="Create Account" handleSubmit={form.handleSubmit(onSubmit)}  form={form} path=""/>
    )
}


