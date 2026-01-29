// 'use client';

// import * as React from "react";
// import { cn } from "@/lib/utils";
// import { Slot } from "@radix-ui/react-slot";
// import { cva, type VariantProps } from "class-variance-authority";

// const buttonVariants = cva(
//   "cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400 outline-none w-full",
//   {
//     variants: {
//       variant: {
//         default: "bg-blue-600 text-white hover:bg-blue-700",
//         destructive: "bg-red-600 text-white hover:bg-red-700",
//         danger: "bg-red-50 text-red-600 hover:bg-red-100",
//         secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
//         outline:"bg-blue-50 hover:bg-blue-100 border border-blue-600 text-gray-800",
//       },
//       size: {
//         default: "h-9 px-4 py-2 ",
//         sm: "h-8 gap-1.5 px-3 ",
//         lg: "h-10 px-6 ",
//         icon: "size-9",
//         "icon-sm": "size-8",
//         "icon-lg": "size-10",
//       },
//     },
//     defaultVariants: {
//       variant: "default",
//       size: "default",
//     },
//   }
// )

// function Button({
//   className,
//   variant,
//   size,
//   asChild = false,
//   ...props
// }: React.ComponentProps<"button"> &
//   VariantProps<typeof buttonVariants> & {
//     asChild?: boolean
//   }) {
//   const Comp = asChild ? Slot : "button"

//   return (
//     <Comp
//       data-slot="button"
//       className={cn(buttonVariants({ variant, size, className }))}
//       {...props}
//     />
//   )
// }

// export { Button, buttonVariants }


'use client';

import * as React from "react";
import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
// بنحتاج Loader من مكتبة lucide-react (موجودة غالباً مع shadcn)
import { Loader2 } from "lucide-react"; 

const buttonVariants = cva(
  "cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all  disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400 outline-none w-full",
  {
    variants: {
      variant: {
        default: "bg-blue-600 text-white hover:bg-blue-700",
        destructive: "bg-red-600 text-white hover:bg-red-700",
        danger: "bg-red-50 text-red-600 hover:bg-red-100",
        secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
        outline:"bg-blue-50 hover:bg-blue-100 border border-blue-600 text-gray-800",
      },
      size: {
        default: "h-9 px-4 py-2 ",
        sm: "h-8 gap-1.5 px-3 ",
        lg: "h-10 px-6 ",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// إضافة loading للـ Interface
interface ButtonProps extends React.ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  loading = false, // القيمة الافتراضية
  children,
  disabled,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      disabled={disabled || loading}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {children}
      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
    </Comp>
  )
}

export { Button, buttonVariants }
