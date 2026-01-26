
'use client'

import { BackLink, ControlShowQuestion, Header, SingleQuestion } from '@/components'
import { useDashboardGetAllQuestions } from '@/lib/query/DashboardQuery'
import { useSession } from 'next-auth/react'
import { useState } from 'react'

export default function Questions() {
    const { data: session, status } = useSession();
    const token = session?.accessToken;
    const { data, isLoading, isFetching } = useDashboardGetAllQuestions(token);

    const [currentIndex, setCurrentIndex] = useState(0);
    const questions = data?.questions || [];
    const currentQuestion = questions[currentIndex];
    console.log("currentQuestion", currentQuestion)
    const handleNext = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(prev => prev + 1)
        }
    }

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1)
        }
    }

    return (
        <section className="flex flex-col gap-6 p-5">

            <div className='flex gap-4'>
                <BackLink />
                <Header title={`[ Quiz] Questions`} icon="CircleQuestionMark" />
            </div>

            <SingleQuestion question={currentQuestion} />
            <div>
                <ControlShowQuestion
                    onNext={handleNext}
                    onPrev={handlePrev}
                    isFirst={currentIndex === 0}
                    isLast={currentIndex === questions.length - 1}
                    currentQuestion={currentQuestion}
                />
            </div>

            <div className="h-20 flex justify-center items-center">
                {isLoading && (
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
                )}
            </div>
        </section>
    );
};

