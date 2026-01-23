
'use client'

import { Header } from '@/components/atoms/Header'
import { useDashboardGetAllExams, useDashboardGetAllSubjects, useDashboardPostSubjects } from '@/lib/query/DashboardQuery'
import { GraduationCap } from 'lucide-react'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import Icon from '@/components/atoms/Icon'
import Image from 'next/image'
import Cart from '@/components/atoms/Cart'
import { Breadcrumb } from '@/components/atoms/Breadcrumb'
import { useParams } from 'next/navigation'

interface Subject {
    _id: string
    name: string
}

const Page = () => {
      const params = useParams();
  const { title } = params;
    const { data, isLoading, isFetching } = useDashboardGetAllExams();



    return (
        <>
            <Breadcrumb items={[{ label: "Home", href: "/home" }, { label: "Exams", href: "/home/exams" }]} />
            <section className="flex flex-col gap-6 p-5">

                <Header title="Exams" icon="FocusedIcon" />

                <ul className='flex flex-col gap-2'>
                    {data?.exams.map((exam: any) => (
                        <li
                            key={exam._id}
                            className='bg-light-primary flex items-center justify-between p-4'
                        >
                            <Link   href={`/home/exams/${exam.title.split(" ")[0]}/questions`}className="flex justify-between w-full">
                                <div>
                                    <h3 className="text-lg text-primary font-semibold">{exam.title}</h3>
                                    <p className="text-accent">{exam.numberOfQuestions} Questions</p>
                                </div>

                                <div className='flex items-center'>
                                    <Icon name="Timer" className="inline-block size-5 text-accent mr-2" />
                                    <p className="text-accent">{exam.duration} Minutes</p>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>


            </section>
        </>
    );
};

export default Page;
