import * as React from "react"

export function Badge({ variant = "default", className = "", ...props }) {
  let base =
    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"

  const variants = {
    default: "bg-gray-900 text-white",
    secondary: "bg-gray-200 text-gray-800",
    outline: "border border-gray-300 text-gray-800",
  }

  return (
    <span className={`${base} ${variants[variant]} ${className}`} {...props} />
  )
}
