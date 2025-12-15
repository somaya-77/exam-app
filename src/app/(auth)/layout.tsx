import AuthInfoPanel from "@/components/templates/AuthInfoPanel";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <main className="h-screen grid grid-cols-1 lg:grid-cols-2">
            <div className="hidden lg:block">
                <AuthInfoPanel />
            </div>

            <div>
                {children}
            </div>
        </main>
    );

}
