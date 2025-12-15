import Icon from "./Icon"

const PlatformItem = ({...props}) => {
  return (
    <div className="flex gap-4 items-start ">
      <Icon name={props.icon} className="size-6"/>

      <div className="-mt-[.39rem]">
        <h3 className="text-primary text-xl">{props.title}</h3>
        <p className="text-accent">{props.description}</p>
      </div>
    </div>
  )
}

export default PlatformItem;
