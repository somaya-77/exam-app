'use client'

import { BackLink, Header,Icon } from '@/components'
import { useDashboardGetAllExams } from '@/lib/query/DashboardQuery'
import Link from 'next/link'
import { useSession } from 'next-auth/react';


export default function Exam() {
    const { data: session, status } = useSession();
    const token = session?.accessToken;
    const { data, isLoading, isFetching } = useDashboardGetAllExams(token);

    console.log("exams data", data)

    return (
        <>
            <section className="flex flex-col gap-6 p-5">
                <div className='flex gap-4'>
                    <BackLink />
                <Header title="Exams" icon="FocusedIcon" />
                </div>

                <ul className='flex flex-col gap-2'>
                    {data?.exams.map((exam: any) => (
                        <li
                            key={exam._id}
                            className='bg-blue-50 flex items-center justify-between p-4'
                        >
                            <Link href={`/exams/${exam.title.split(" ")[0]}/questions`} className="flex justify-between w-full">
                                <div>
                                    <h3 className="text-lg text-blue-600 font-semibold">{exam.title}</h3>
                                    <p className="text-gray-500">{exam.numberOfQuestions} Questions</p>
                                </div>

                                <div className='flex items-center'>
                                    <Icon name="Timer" className="inline-block size-5 text-gray-500 mr-2" />
                                    <p className="text-gray-800">Duration: {exam.duration} Minutes</p>
                                </div>
                            </Link>
                        </li>
                    ))}

                    {/* <p className="text-gray-600">End of list</p> */}
                </ul>

                <div className="h-20 flex justify-center items-center">
                    {isLoading && (
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    )}
                </div>
            </section>
        </>
    );
}