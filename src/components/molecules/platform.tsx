import PlatformItem from "../atoms/platform-item";
import { platformData } from "@/lib/constance/constance";

export default function Platform ()  {
    return (
        <div className="flex flex-col gap-10">
            {platformData.map((item) => {
                return (
                    <PlatformItem key={item.id} {...item} />
                )
            })}
        </div>
    )
}


