'use client';

import AuthForm from "@/components/organism/AuthForm";
import { confirmInputs } from "@/lib/constance";
import { useCreatePasswordMutation } from "@/lib/query/AuthQuery";
import { createPasswordDefaultValues, createPasswordFormValues, createPasswordSchema } from "@/lib/schemas/createPasswordSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const page = () => {
  const createPasswordMutation = useCreatePasswordMutation();
  const form = useForm<createPasswordFormValues>({
    resolver: zodResolver(createPasswordSchema),
    defaultValues: createPasswordDefaultValues,
  });

  const onSubmit = (data: createPasswordFormValues) => {
    createPasswordMutation.mutate(data);
  };

  return (
    <AuthForm<createPasswordFormValues> title="Create a New Password" data={confirmInputs} titleBtn="reset password" handleSubmit={form.handleSubmit(onSubmit)} path="" form={form} />
  )
}

export default page
