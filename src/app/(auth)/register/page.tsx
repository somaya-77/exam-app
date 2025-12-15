'use client';

import AuthForm from "@/components/organism/AuthForm";
import { registerInputs } from "@/lib/constance";
import { useRegisterMutation } from "@/lib/query/AuthQuery";
import { registerDefaultValues, RegisterFormValues, registerSchema } from "@/lib/schemas/registerSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const page = () => {
  const registerMutation = useRegisterMutation();
  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: registerDefaultValues,
  });


  const onSubmit = (data: RegisterFormValues) => {
    registerMutation.mutate(data);
  };

  return (
    <AuthForm<RegisterFormValues> title="create account" data={registerInputs} titleBtn="create account" handleSubmit={form.handleSubmit(onSubmit)} path="" form={form} />
  )
}

export default page
