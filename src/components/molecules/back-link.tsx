'use client';
import { useRouter } from "next/navigation";
import { Icon } from "@/components";

export default function BackLink({ otp }: { otp?: boolean }) {
    const router = useRouter()
    return (
        <>
            {otp ?
                <button onClick={() => router.back()} className="mb-4 border border-gray-200 size-10 cursor-pointer">
                    <Icon name="MoveLeft" className="mx-auto" />
                </button>
                :
                <button onClick={() => router.back()} className="bg-white border border-blue-600 w-9 h-[4.80rem] cursor-pointer">
                    <Icon name="ChevronLeft" className="size-5 text-blue-600 mx-auto" />
                </button>
            }


        </>
    )
}