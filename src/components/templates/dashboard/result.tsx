import ResultExam from "./result-exam";
import ResultQuestions from "./result-questions";


export default function Result () {
    return (
        <section>
            <h2 className="text-blue-600 font-semibold text-2xl">Results :</h2>

            <div className="grid grid-cols-4">
                <div>
                    <ResultExam />
                </div>
                <div className="col-span-3">
                    <ResultQuestions />
                </div>
            </div>
            <div></div>
        </section>
    )
}