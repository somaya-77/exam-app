'use client';
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

export default function BackLink() {
    const router = useRouter()
    return (
        <button onClick={() => router.back()} className="bg-white border border-blue-600 w-9 h-[4.80rem] cursor-pointer">

            <ChevronLeft className="size-5 text-blue-600 mx-auto" />
        </button>
    )
}