"use client";

import Link from "next/link";
import {Icon} from "@/components";
import { usePathname } from "next/navigation";
import { DataProps } from "@/lib/types/types";
import { data } from "@/lib/constance/constance";
import { cn } from "@/lib/utils";


export default function SidebarLinks () {
  const pathname = usePathname();

  return (
    <div>
      {data.map((item: DataProps) => {
        const { id, title, icon, path } = item;
        // const isActive = pathname.startsWith(path); 
        const isActive = path === "/" 
    ? pathname === "/" 
    : pathname.startsWith(path);

        return (
          <Link
            href={path}
            key={id}
            className={`flex gap-2 items-center p-3 h-14  ${
              isActive
                ? "text-primary bg-blue-100 border border-blue-500" 
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            <Icon name={icon} className={cn(isActive ? "text-blue-500": "text-gray-500")} />
            <span className={cn(isActive ? "text-blue-500": "text-gray-500")}>{title}</span>
          </Link>
        );
      })}
    </div>
  );
};

