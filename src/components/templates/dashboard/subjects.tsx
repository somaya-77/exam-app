'use client'
import { useInView } from "react-intersection-observer";
import { useDiplomasHook } from '@/hooks/use-diplomas';
import { Header, Cart } from '@/components';
import { Subject } from '@/lib/types/types';
import { useEffect } from 'react';

export default function Subjects() {
    const { subjects, loadMore, page, numberOfPages, isFetching } = useDiplomasHook()

    const { ref, inView } = useInView({
        threshold: 0.5,
    });
    useEffect(() => {
        if (inView) {
            loadMore();
        }
    }, [inView]);
    return (
            <section className="flex flex-col gap-6 p-5">
                <Header title="Diplomas" icon="GraduationCap" />

                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {subjects?.map((subject: Subject) => (
                        <li key={subject._id} className="w-full">
                            <Cart subject={subject} />
                        </li>
                    ))}
                </ul>

                <div ref={ref} className="h-20 flex justify-center items-center">
                    {isFetching ? (
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    ) : page < numberOfPages ? (
                        <p className="text-gray-600 italic">Scroll for more...</p>
                    ) : (
                        <p className="text-gray-600">All subjects loaded</p>
                    )}
                </div>
            </section>
    );
}