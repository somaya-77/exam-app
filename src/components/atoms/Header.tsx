import Icon from "./Icon";

export function Header({ title, icon }: { title: string; icon: string }) {
    return (
        <div className="bg-primary text-white p-4 h-[4.80rem] flex items-center gap-4">
           <Icon name={icon} className="size-11 text-white" />
            <h1 className="text-[2.18rem] font-semibold">{title}</h1>
        </div>
    );
}
