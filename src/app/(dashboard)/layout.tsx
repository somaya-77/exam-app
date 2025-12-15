import { Breadcrumb } from "@/components/atoms/Breadcrumb";
import Sidebar from "@/components/organism/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      {/* <Sidebar /> */}
      <Sidebar />
      <div className="ml-80 flex-1">
        {/* <Navbar /> */}
        <main>{children}</main>
      </div>
    </div>
  );
}
