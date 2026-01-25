'use client'
import Icon from "../atoms/icon";
import { useSession } from "next-auth/react";
import { Avatar, AvatarFallback, AvatarImage } from "../atoms/avatar";


export default function UserInfo() {

    const session = useSession()
    console.log("session",session?.data?.accessToken)

    const user = session?.data?.user;
    return (
        <div className="flex items-center gap-2">
            <Avatar className="border border-blue-500">
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback>CN</AvatarFallback>
            </Avatar>

            <div className="flex-1">
                <h3 className="text-blue-500">{user?.username}</h3>
                <p className="text-gray-500 text-sm">{user?.email}</p>
            </div>
            <div>
                <Icon className="text-gray-500" name="EllipsisVertical" />
            </div>
        </div>
    )
}

