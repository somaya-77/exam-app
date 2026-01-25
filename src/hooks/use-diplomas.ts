'use client'

import { Subject } from '@/lib/types/types';
import { useEffect, useState } from 'react';
import { useDashboardGetAllSubjects, useDashboardPostSubjects } from '@/lib/query/DashboardQuery';
import { useSession } from 'next-auth/react';

export function useDiplomasHook() {
    const [page, setPage] = useState(1)
    const [subjects, setSubjects] = useState<Subject[]>([])
    const [numberOfPages, setNumberOfPages] = useState(1)
    const { data: session, status } = useSession();

    const token = session?.accessToken;
    const { data, isLoading, isFetching } = useDashboardGetAllSubjects(page, token);

    console.log("subjects data", data)
    const handleNextPage = () => {
        if (!data) return;
        const { currentPage, numberOfPages } = data.metadata;
        if (currentPage < numberOfPages) {
            setPage(currentPage + 1);
        }
    };

    useEffect(() => {
        if (data?.subjects) {
            setSubjects((prev) => {
                if (page === 1) return data.subjects;

                const existingIds = new Set(prev.map(s => s._id));
                const uniqueNewSubjects = data.subjects.filter(
                    (s: Subject) => !existingIds.has(s._id)
                );
                return [...prev, ...uniqueNewSubjects];
            });
            setNumberOfPages(data.metadata.numberOfPages);
        }
    }, [data, page]); 
    const loadMore = () => {
        if (page < numberOfPages && !isFetching) {
            setPage((prev) => prev + 1);
        }
    };
    return {
        subjects, loadMore, page, numberOfPages, isFetching
    }
}