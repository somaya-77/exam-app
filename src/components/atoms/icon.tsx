import React from "react";
import { cn } from "@/lib/utils";
import { GraduationCap, UserRound, EllipsisVertical,ChevronDown,Timer, CircleQuestionMark, LogOut, Lock, CircleUserRound, ArrowRight, ChevronLeft, ChevronRight, MoveLeft, CheckIcon, ClosedCaption, X, Check } from "lucide-react";
import { Logo, FileIcon, TailoredIcon, FocusedIcon,SmartIcon } from "@/lib/svg";



const iconMap: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
    FileIcon,
    TailoredIcon,
    FocusedIcon,
    SmartIcon,
    ChevronLeft,
    ArrowRight,
    ChevronRight,
    CircleQuestionMark,
    MoveLeft,
    CheckIcon,
    ClosedCaption,
    X,
    Check,
    //
    UserRound,
    GraduationCap,
    LogOut,
    Lock,
    CircleUserRound,
    Logo,
    Timer,
    EllipsisVertical,
    ChevronDown
}
// Types
export type IconName = keyof typeof iconMap;
export type IconProps = {} & React.SVGProps<SVGSVGElement> & {
    name: IconName;
    size?: number | string;
    disabled?: boolean;
    className?: string;
};


export default function Icon ({ name, size, disabled, className, ...props }: IconProps) {

    const Comp = (iconMap[name as string] ?? (() => null)) as React.ComponentType<React.SVGProps<SVGSVGElement>>;
    const componentClassName = cn(
        "cursor-pointer",
        size ? `w-${size} h-${size}` : "w-5 h-5",
        className,
        disabled && "opacity-50 cursor-not-allowed"
    )
    return (<Comp {...props} className={componentClassName} />)
}


