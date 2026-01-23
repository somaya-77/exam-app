'use client'

import { Subject } from '@/lib/types/types';
import { useEffect, useState } from 'react';
import { useDashboardGetAllSubjects, useDashboardPostSubjects } from '@/lib/query/DashboardQuery';

export default function useDiplomasHook() {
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
    return {
        subjects, loadMore, page, numberOfPages
    }
}