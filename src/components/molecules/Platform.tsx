import PlatformItem from "../atoms/PlatformItem";

interface PlatformData {
    id: number;
    icon: string;
    title: string;
    description: string;
}

const data: PlatformData[] = [
    { id: 1, icon: "TailoredIcon", title: "Tailored Diplomas", description: "Choose from specialized tracks like Frontend, Backend, and Mobile Development." },
    { id: 2, icon: "FocusedIcon", title: "Focused Exams", description: "Access topic-specific tests including HTML, CSS, JavaScript, and more." },
    { id: 3, icon: "SmartIcon", title: "Smart Multi-Step Forms", description: "Choose from specialized tracks like Frontend, Backend, and Mobile Development." },
]
const Platform = () => {
    return (
        <div className="flex flex-col gap-6">
            {data.map((item: PlatformData) => {

                return (
                    <PlatformItem key={item.id} {...item} />
                )
            })}
        </div>
    )
}

export default Platform
