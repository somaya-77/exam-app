'use client';

import Link from "next/link";
import { BackLink, Fields } from "@/components";
import { FieldValues } from "react-hook-form";
import { AuthFormProps } from "@/lib/types/types";
import { useSearchParams } from "next/navigation";

export default function AuthForm<T extends FieldValues>({ title, data, titleBtn, handleSubmit, path, form, titleLinkPage, description, icon }: AuthFormProps<T>) {
    const searchParams = useSearchParams();
    const email = searchParams.get('email');
    return (
        <div className="h-screen flex flex-col gap-4 w-2/3 m-auto justify-center">
            {title === "Verify OTP" && <BackLink otp />}
            <h3 className="title font-bold text-3xl mb-4">{title}</h3>

            {description && <p className="text-gray-500 mb-2">{description}</p>}
            {title === "Verify OTP" && <div className="flex items-center gap-2 -mt-4">
                <p>{email}.</p>
                <Link href="/forgot-password" className="text-blue-600 underline">Edit</Link>
            </div>}

            {/* inputs */}
            <Fields data={data} path={path} titleLinkPage={titleLinkPage} form={form} icon={icon} titleBtn={titleBtn} handleSubmit={handleSubmit} title={title} />
        </div>
    )
}









