import ExamApp from "../atoms/ExamApp"
import Platform from "../molecules/Platform"

const AuthInfoPanel = () => {
    return (
        <div className="bg-blue-50 w-full h-screen flex items-center justify-center flex-col">
            <div className="w-2/3 flex flex-col items-center justify-center">
                <ExamApp />

              <div className="flex flex-col gap-8 py-16 items-center">
                  <div>
                    <h2 className="font-bold title text-3xl">Empower your learning journey with our smart exam platform.</h2>
                </div>

                <Platform />
              </div>
            </div>
        </div>
    )
}

export default AuthInfoPanel
