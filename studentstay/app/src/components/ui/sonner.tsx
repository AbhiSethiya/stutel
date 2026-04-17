import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      className="toaster group"
      position="top-center"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-white/90 group-[.toaster]:backdrop-blur-xl group-[.toaster]:text-wine-900 group-[.toaster]:border-gold-500/20 group-[.toaster]:shadow-2xl font-serif rounded-2xl px-5 py-4",
          title: "text-base font-medium",
          description: "group-[.toast]:text-wine-900/60 font-sans text-sm mt-1",
          actionButton:
            "group-[.toast]:bg-gold-500 group-[.toast]:text-white font-sans rounded-xl",
          cancelButton:
            "group-[.toast]:bg-[#F5F0EA] group-[.toast]:text-wine-900/60 font-sans rounded-xl",
          success: "group-[.toaster]:bg-green-50/90 group-[.toaster]:border-green-200 group-[.toaster]:text-green-900",
          error: "group-[.toaster]:bg-red-50/90 group-[.toaster]:border-red-200 group-[.toaster]:text-red-900",
          warning: "group-[.toaster]:bg-yellow-50/90 group-[.toaster]:border-yellow-200 group-[.toaster]:text-yellow-900",
          info: "group-[.toaster]:bg-blue-50/90 group-[.toaster]:border-blue-200 group-[.toaster]:text-blue-900",
        },
      }}
      icons={{
        success: <CircleCheckIcon className="w-5 h-5 text-green-600" />,
        info: <InfoIcon className="w-5 h-5 text-blue-600" />,
        warning: <TriangleAlertIcon className="w-5 h-5 text-yellow-600" />,
        error: <OctagonXIcon className="w-5 h-5 text-red-600" />,
        loading: <Loader2Icon className="w-5 h-5 animate-spin text-gold-500" />,
      }}
      {...props}
    />
  )
}

export { Toaster }
