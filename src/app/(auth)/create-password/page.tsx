import { confirmInputs } from "@/lib/constance/constance";
import AuthForm from "@/components/organism/AuthForm";
import useCreatePasswordHook from "@/hooks/use-create-password";
import { createPasswordFormValues } from "@/lib/schemas/create-password.schema";

export default function Page() {
  const { form, onSubmit } = useCreatePasswordHook()

  return (
    <AuthForm<createPasswordFormValues> title="Create a New Password" data={confirmInputs} titleBtn="reset password" handleSubmit={form.handleSubmit(onSubmit)} path="" form={form} />
  )
}

