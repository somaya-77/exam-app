"use client"

import {
  InfoIcon,
  Loader2Icon,
  TriangleAlertIcon,
} from "lucide-react"
import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import {Icon} from "@/components";

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: <Icon name="Check" className="size-6 text-green-600" />,
        info: <InfoIcon className="size-6" />,
        warning: <TriangleAlertIcon className="size-6" />,
        error: <Icon name="X" className="size-6 text-red-600" />,
        loading: <Loader2Icon className="size-6 animate-spin" />,
      }}
      style={
        {
          "--normal-bg": "#1F2937",
          "--normal-text": "#ffffff",
          "--normal-border": "",
          "--border-radius": "",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
