'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toLocalEgyptianPhone } from "@/lib/utils";
import { profileDefaultValues, ProfileFormValues, profileSchema } from "@/lib/schemas/profile.schema";
import { useSession } from "next-auth/react";
import { useEditProfile } from "@/lib/query/AuthQuery";

export default function useProfileHook() {
    const { data: session } = useSession();
    const token = session?.accessToken;
    const mutation = useEditProfile(token);
    
    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(profileSchema),
        defaultValues: profileDefaultValues,
    });

    const onSubmit = (data: ProfileFormValues) => {

        const payload = {
            ...data,
            phone: toLocalEgyptianPhone(data.phone),
        };
        mutation.mutate(payload);
    };

    return {
        form, onSubmit
    }
}