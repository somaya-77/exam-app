import { Avatar, AvatarFallback, AvatarImage } from "../atoms/Avatar"
import Icon from "../atoms/Icon"


const UserInfo = () => {
    return (
        <div className="flex items-center gap-2">
            <Avatar className="border border-primary">
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback>CN</AvatarFallback>
            </Avatar>

            <div className="flex-1">
                <h3 className="text-primary">Firstname</h3>
                <p className="text-accent text-sm">user-email@example.com</p>
            </div>
            <div>
                <Icon className="text-accent" name="EllipsisVertical" />
            </div>
        </div>
    )
}

export default UserInfo
