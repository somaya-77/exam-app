'use client'

import AuthForm from "@/components/templates/AuthForm"
import {useForgotPasswordHook} from "@/hooks/use-forgot-password"
import { forgotPasswordInputs } from "@/lib/constance/constance"
import { ForgotPasswordFormValues } from "@/lib/schemas/forgot-password.schema"

export default function ForgotPasswordForm () {
    const { form, onSubmit } = useForgotPasswordHook()

    return (
        <AuthForm<ForgotPasswordFormValues> title="forgot password" data={forgotPasswordInputs} titleBtn="Continue" handleSubmit={form.handleSubmit(onSubmit)} icon form={form} path="" description="Don’t worry, we will help you recover your account."/>
    )
}


