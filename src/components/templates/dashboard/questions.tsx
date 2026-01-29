
'use client'

import { BackLink, ControlShowQuestion, Header, SingleQuestion } from '@/components'
import { Progress } from '@/components/ui/progress'
import { useDashboardGetAllQuestions } from '@/lib/query/DashboardQuery'
import { useSession } from 'next-auth/react'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import Result from './result'

export default function Questions() {
    const pathname = usePathname();
    const segments = pathname.split('/');
    const examName = segments[1];
    const { data: session } = useSession();
    const token = session?.accessToken;
    const { data, isLoading } = useDashboardGetAllQuestions(token);

    const [currentIndex, setCurrentIndex] = useState(52);
    const questions = data?.questions || [];
    const totalQuestions = questions.length;
    const currentQuestion = currentIndex;
    const activeQuestionData = questions[currentIndex];

    console.log("totalQuestions", totalQuestions, currentQuestion)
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
                <Header title={`[${examName} Quiz] Questions`} icon="CircleQuestionMark" />
            </div>
            <div className='bg-white p-5 flex flex-col gap-8'>
                <Progress
                    current={totalQuestions > 0 ? currentQuestion : 0}
                    total={totalQuestions}
                    exam={examName}
                />

                {totalQuestions === currentQuestion ? <Result /> : <>
                    <SingleQuestion question={activeQuestionData} />
                    <div>
                        <ControlShowQuestion
                            onNext={handleNext}
                            onPrev={handlePrev}
                            isFirst={currentIndex === 0}
                            isLast={currentIndex === questions.length - 1}
                            currentQuestion={activeQuestionData}
                            questionIndex={currentIndex}

                        />
                    </div>
                </>}

                <div className="h-20 flex justify-center items-center">
                    {isLoading && (
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
                    )}
                </div>
            </div>
        </section>
    );
};

