import { cn } from "@/lib/utils"
import ExamApp from "../atoms/exam-app"
import Platform from "../molecules/Platform"

export default function AuthInfoPanel() {
    return (
        <aside className={cn(
            "bg-blue-50 w-full h-screen relative overflow-hidden",
            "before:absolute before:bg-blue-300 before:size-80 before:top-20 before:-right-6 before:rounded-full",
            "after:absolute after:bg-blue-300 after:size-80 after:-bottom-16 after:-left-16 after:rounded-full after:blur-3xl ",
        )}>

            <div className="h-full w-full flex flex-col items-center justify-center z-10 backdrop-blur-3xl">
                <div className="w-[60%] h-full my-30 flex flex-col justify-between">
                    <ExamApp />

                    <div className="flex flex-col gap-16  items-center">
                        <div>
                            <h2 className="font-bold title text-3xl">Empower your learning journey with our smart exam platform.</h2>
                        </div>

                        <Platform />
                    </div>
                </div>
            </div>
        </aside>
    )
}


