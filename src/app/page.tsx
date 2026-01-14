'use client';

import AuthForm from "@/components/organism/AuthForm";
import { loginInputs } from "@/lib/constance";
import { useLoginMutation } from "@/lib/query/AuthQuery";
import { loginDefaultValues, loginFormValues, loginSchema } from "@/lib/schemas/loginSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const page = () => {
    const loginMutation = useLoginMutation();
    const form = useForm<loginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: loginDefaultValues,
    });

    const onSubmit = (data: loginFormValues) => {
        console.log("oooo")
        loginMutation.mutate(data);
    };

    return (
        <AuthForm<loginFormValues> title="login" data={loginInputs} titleBtn="login" handleSubmit={form.handleSubmit(onSubmit)} path="" form={form} />
    )
}

export default page
