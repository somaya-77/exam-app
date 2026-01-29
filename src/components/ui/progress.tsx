"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import * as ProgressPrimitive from "@radix-ui/react-progress"

function Progress({
  className,
  value,
  current,
  total,
  exam,
  ...props
}: { current: number, exam: string, total: number } & React.ComponentProps<typeof ProgressPrimitive.Root>) {

  const percentage = total > 0 ? (current / total) * 100 : 0

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-gray-500 text-sm">
        <p>Frontend Development - {exam} Quiz</p>
        <p>Question <span className="text-blue-600 font-bold">{current}</span> of {total}</p>
      </div>
      <ProgressPrimitive.Root
        className={cn(
          "bg-blue-50 relative h-4 w-full overflow-hidden",
          className
        )}
        value={percentage}
        {...props}
      >
        <ProgressPrimitive.Indicator
          className="bg-blue-600 h-full w-full flex-1 transition-all duration-500 ease-in-out"
          style={{ transform: `translateX(-${100 - percentage}%)` }}
        />
      </ProgressPrimitive.Root>
    </div>
  )
}

export { Progress }
