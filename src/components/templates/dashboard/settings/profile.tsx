'use client';

import { data, profileInputs, registerInputs } from "@/lib/constance/constance";
import RegisterForm from "../../auth/register-form";
import { Button, TypeInputs } from "@/components";
import useRegisterHook from "@/hooks/use-register";
import { useSession } from "next-auth/react";
import { useEditProfile, useRegisterMutation } from "@/lib/query/AuthQuery";
import { useEffect } from "react";
import useProfileHook from "@/hooks/use-profile";


export default function Profile() {
    const { data: session } = useSession();
    const token = session?.accessToken;
    const data = session?.user;
    console.log("session user data", data);
    const mutation = useEditProfile(token);
    const { form, onSubmit } = useProfileHook()

    useEffect(() => {
        form.reset({
            email: data?.email || "",
            phone: data?.phone || "",
            lastName: data?.lastName || "",
            username: data?.username || "",
            firstName: data?.firstName || "",
        })

    }, [data])

    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="h-[90%]">

            <div className="flex flex-col gap-6 justify-center items-center w-full ">
                <div className="flex gap-6 w-full">
                    {profileInputs
                        .filter(item => item.name === "firstName" || item.name === "lastName")
                        .map(item => (
                            <div key={item.id} className="w-1/2">
                                <TypeInputs {...item} form={form} />
                            </div>
                        ))}
                </div>

                {profileInputs
                    .filter(item => item.name !== "firstName" && item.name !== "lastName")
                    .map(item => (
                        <div key={item.id} className="w-full">
                            <TypeInputs {...item} form={form} />
                        </div>
                    ))}
            </div>

            <div className="flex gap-5 mt-10">
                <Button variant="danger">Delete My Account</Button>
                <Button type="submit">Save Changes</Button>
            </div>

        </form>
    )
}