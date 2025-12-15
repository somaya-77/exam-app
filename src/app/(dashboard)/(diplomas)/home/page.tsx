'use client'

import { Header } from '@/components/atoms/Header'
import { useDashboardGetAllSubjects, useDashboardPostSubjects } from '@/lib/query/DashboardQuery'
import { GraduationCap } from 'lucide-react'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import Icon from '@/components/atoms/Icon'
import Image from 'next/image'
import Cart from '@/components/atoms/Cart'
import { Breadcrumb } from '@/components/atoms/Breadcrumb'

interface Subject {
  _id: string
  name: string
}

const Page = () => {
  const [page, setPage] = useState(1)
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [numberOfPages, setNumberOfPages] = useState(1)
  const { data, isLoading, isFetching } = useDashboardGetAllSubjects(page);

  const handleNextPage = () => {
    if (!data) return;
    const { currentPage, numberOfPages } = data.metadata;
    if (currentPage < numberOfPages) {
      setPage(currentPage + 1);
    }
  };
  useEffect(() => {
    if (data?.subjects) {
      setSubjects((prev) => [...prev, ...data.subjects])
      setNumberOfPages(data.metadata.numberOfPages)
    }
  }, [data])
  const addSubjectMutation = useDashboardPostSubjects();

  const loadMore = () => {
    if (page < numberOfPages) setPage((prev) => prev + 1)
  }


  const handleAddSubject = () => {
    addSubjectMutation.mutate({ name: "New Subject" });
  }


  return (
    <>

      <Breadcrumb items={[{ label: "Home", href: "/home" }]} />
      <section className="flex flex-col gap-6 p-5">

        <Header title="Diplomas" icon="GraduationCap" />

        <ul className='grid grid-cols-1 md:grid-cols-2 lg:grid-col-3 gap-2'>
          {subjects?.map((subject: any) => (
            <li
              key={subject._id}
            >
              <Cart subject={subject} />
            </li>
          ))}
        </ul>

        <div className="flex gap-2 mx-auto">
          <button
            onClick={loadMore}
            disabled={page === numberOfPages}
            className={`flex flex-col gap-2 items-center text-accent 
      ${page === numberOfPages ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:text-blue-600'}`}
          >
            Scroll to view more
            <Icon name="ChevronDown" className='text-gray-text' />
          </button>


          {/* {isFetching && <span className="ml-2">Loading...</span>} */}
        </div>
      </section>
    </>
  );
};

export default Page;
