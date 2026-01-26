import { AnswersProps, SingleQuestionProps } from "@/lib/types/types";
import { Answers } from "@/components";

export default function SingleQuestion({ question }: { question: SingleQuestionProps }) {
    console.log("question", question)
    return (
        <div className="flex flex-col gap-5 bg-white p-5" >
            <h3 className="text-blue-600 font-semibold text-2xl">{question?.question}</h3>

            <ul className="flex flex-col gap-2.5">
                {question?.answers.map((answer: AnswersProps) => {
                    return (
                        <Answers answer={answer} />
                    )
                })}
            </ul>
        </div>
    )
}