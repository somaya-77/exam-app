import PlatformItem from "../atoms/PlatformItem";
import { platformData } from "@/lib/constance/constance";

const Platform = () => {
    return (
        <div className="flex flex-col gap-9">
            {platformData.map((item) => {
                return (
                    <PlatformItem key={item.id} {...item} />
                )
            })}
        </div>
    )
}

export default Platform
