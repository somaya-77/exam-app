'use client'

import AuthForm from "@/components/templates/AuthForm";
import { confirmInputs } from "@/lib/constance/constance";
import { useCreatePasswordHook } from "@/hooks/use-create-password";
import { createPasswordFormValues } from "@/lib/schemas/create-password.schema";

export default function CreatePasswordForm() {
    const { form, onSubmit } = useCreatePasswordHook()

    return (
        <AuthForm<createPasswordFormValues> title="Create a New Password" data={confirmInputs} titleBtn="reset password" handleSubmit={form.handleSubmit(onSubmit)} path="" form={form} />
    )
}
