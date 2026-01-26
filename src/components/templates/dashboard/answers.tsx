import { AnswersProps } from "@/lib/types/types";




export default function Answers({ answer }: { answer: AnswersProps }) {

    return (
        <li
            className='bg-blue-50 p-4'
        >
            <div className="flex justify-between w-full">
                <h3 className="">{answer.answer}</h3>
            </div>
        </li>
    )
} 