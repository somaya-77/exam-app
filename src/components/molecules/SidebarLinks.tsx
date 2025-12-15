"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "../atoms/Icon";

interface DataProps {
  id: number;
  title: string;
  icon: string;
  path: string;
}

const data: DataProps[] = [
  { id: 1, title: "Diplomas", icon: "GraduationCap", path: "/home" },
  { id: 2, title: "Account Settings", icon: "UserRound", path: "/account-settings" }
];

const SidebarLinks = () => {
  const pathname = usePathname();

  return (
    <div>
      {data.map((item: DataProps) => {
        const { id, title, icon, path } = item;
        const isActive = pathname.startsWith(path); 

        return (
          <Link
            href={path}
            key={id}
            className={`flex gap-2 items-center p-3 h-14  ${
              isActive
                ? "text-primary bg-light-primary border border-primary" 
                : "text-accent"
            }`}
          >
            <Icon name={icon} />
            <span>{title}</span>
          </Link>
        );
      })}
    </div>
  );
};

export default SidebarLinks;
