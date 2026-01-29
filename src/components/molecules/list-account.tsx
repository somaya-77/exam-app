'use client'
import { Icon } from "@/components";
import { accountSettingsData } from "@/lib/constance/constance";
import { useLogout } from "@/lib/query/AuthQuery";
import { cn } from "@/lib/utils";
import { useSession } from "next-auth/react";
import Link from "next/link";


export default function ListAccount() {

    // const session = useSession()
    // const token = session?.data?.accessToken
    const { mutate: logout, isPending } = useLogout()
    return (
        <div className="bg-white flex flex-col w-84 p-5 h-[calc(100vh-13.3rem)]">
            {/* 1. Links */}
            <div className="flex-1">
                {accountSettingsData.map(item => {
                    const { id, title, icon, path } = item;
                    const isActive = true;
                    //     const isActive = path === "/" 
                    // ? pathname === "/" 
                    // : pathname.startsWith(path);

                    return (
                        <Link
                            href={path}
                            key={id}
                            className={`flex gap-2 items-center p-3 text-sm h-14 ${isActive
                                ? "text-primary bg-blue-100 "
                                : "text-gray-500 hover:bg-gray-100"
                                }`}
                        >
                            <Icon name={icon} className={cn("mb-2", isActive ? "text-blue-500" : "text-gray-500")} />
                            <span className={cn(isActive ? "text-blue-500" : "text-gray-500")}>{title}</span>
                        </Link>
                    );
                })}
            </div>

            {/* 2. bottom */}
            <button onClick={() => logout()}
                disabled={isPending} className="flex gap-2 text-red-600 cursor-pointer bg-red-50 p-3 w-full">
                <Icon name="LogOut" className="rotate-180" />
                <span>Logout</span>
            </button>
        </div>
    )
}