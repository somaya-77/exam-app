import { Icon } from "@/components";
import { FocusedIcon } from "@/lib/svg";

export default function Header({ title, icon }: { title: string; icon: string }) {
    return (
        <header className="bg-blue-600 text-white p-4 h-[4.80rem] flex items-center gap-4 w-full">
            <Icon name={icon} className="size-11 text-white" color="#ffffff"/>
            <h1 className="text-[2.18rem] font-semibold">{title}</h1>
        </header>
    );
}
