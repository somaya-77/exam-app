'use client';

import { Toaster } from '@/components/ui/sonner';
import NextAuthProvider from '@/lib/providers/next-auth.provider';

import {
    useQuery,
    useMutation,
    useQueryClient,
    QueryClient,
    QueryClientProvider,
} from '@tanstack/react-query';

const MainLayout = ({ children }: { children: React.ReactNode }) => {
    const queryClient = new QueryClient()
    return (
        <NextAuthProvider>
            <QueryClientProvider client={queryClient}>
                <Toaster position="top-center"/>
                {children}
            </QueryClientProvider>
        </NextAuthProvider>
    )
}

export default MainLayout;
