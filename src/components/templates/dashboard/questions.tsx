
'use client'

import { BackLink, Header, Icon } from '@/components'
import { useDashboardGetAllExams, useDashboardGetAllQuestions, useDashboardGetAllSubjects, useDashboardPostSubjects } from '@/lib/query/DashboardQuery'
import { GraduationCap } from 'lucide-react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'




export default function Questions() {
      const { data: session, status } = useSession();
        const token = session?.accessToken;
    const { data, isLoading, isFetching } = useDashboardGetAllQuestions(token);
    return (
        <>

            <section className="flex flex-col gap-6 p-5">

                <div className='flex gap-4'>
                    <BackLink />
                    <Header title={`[ Quiz] Questions`} icon="CircleQuestionMark" />
                </div>

                <ul className='flex flex-col gap-2'>
                    {data?.questions.map((exam: any) => (
                        <li
                            key={exam._id}
                            className='bg-blue-50 flex items-center justify-between p-4'
                        >
                            <Link href={``} className="flex justify-between w-full">
                                <div>
                                    <h3 className="text-lg text-primary font-semibold">{exam.title}</h3>
                                    <p className="text-gray-400">{exam.numberOfQuestions} Questions</p>
                                </div>

                                <div className='flex items-center'>
                                    <Icon name="Timer" className="inline-block size-5 text-gray-400 mr-2" />
                                    <p className="text-gray-400">{exam.duration} Minutes</p>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>


            </section>
        </>
    );
};

