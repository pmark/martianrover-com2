import type { SVGProps } from "react";

export function MartianRoverIcon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" strokeWidth="1" fill="currentColor" className="text-primary/20 dark:text-primary/40" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" strokeDasharray="4 4" />
        <path d="m16 8-8 8" />
      </svg>
    )
  }
