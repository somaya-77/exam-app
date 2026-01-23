import { TailoredIcon } from "@/lib/svg";
import Icon from "./Icon"

const PlatformItem = ({ ...props }) => {
  return (
    <div className="flex gap-4 items-start ">
      <div>{props.icon}</div>

      <div>
        <h3 className="text-blue-600 font-semibold text-xl">{props.title}</h3>
        <p className="text-gray-700 mt-2">{props.description}</p>
      </div>
    </div>
  )
}

export default PlatformItem;
