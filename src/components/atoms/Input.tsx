import * as React from "react"
import { cn } from "@/lib/utils"

// We extend the standard props to include an "error" boolean
interface InputProps extends React.ComponentProps<"input"> {
  error?: boolean
}

function Input({ className, type, error, ...props }: InputProps) {
  return (
    <input
      type={type}
      data-slot="input"
      aria-invalid={error ? "true" : "false"} 
      className={cn(
        "w-full min-w-0 h-[2.90rem] bg-transparent px-3 py-1 border text-base md:text-sm outline-none dark:bg-input/30 transition-colors placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        
        // Default Border Styles
        "border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-200 focus-visible:border-blue-600",
        
        // Error Styles (Applied if error is true)
        error && "border-red-500 focus-visible:ring-red-200 focus-visible:border-red-600",
        
        className
      )}
      {...props}
    />
  )
}

export { Input }