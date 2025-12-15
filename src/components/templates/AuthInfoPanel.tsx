import ExamApp from "../atoms/ExamApp"
import Platform from "../molecules/Platform"


const AuthInfoPanel = () => {
    return (
        <div className="bg-blur w-full h-screen flex items-center justify-center flex-col">
            <div className="w-2/3 flex flex-col items-center justify-center gap-12">
                <ExamApp />

                <div>
                    <h2 className="font-bold text-3xl">Empower your learning journey with our smart exam platform.</h2>
                </div>

                <Platform />
            </div>
        </div>
    )
}

export default AuthInfoPanel
