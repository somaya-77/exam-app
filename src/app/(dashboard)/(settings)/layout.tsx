import { BackLink, Header, ListAccount } from "@/components";



export default function SettingsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="p-5">
            {/* header */}
            <div className='flex gap-4'>
                <BackLink />
                <Header title="Account Settings" icon="UserRound" />
            </div>
            <div className="py-5 flex gap-5 ">
                {/* list */}
                <ListAccount />
                {/* content */}
                <section className="bg-white p-5 w-full ">{children}</section>
            </div>
        </div>
    );
}
