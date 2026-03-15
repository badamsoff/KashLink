"use client"

import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  size?: "sm" | "md" | "lg"
  showText?: boolean
}

export function Logo({ className, size = "md", showText = true }: LogoProps) {
  const sizes = {
    sm: { icon: 24, text: "text-lg" },
    md: { icon: 32, text: "text-xl" },
    lg: { icon: 48, text: "text-3xl" }
  }

  const { icon, text } = sizes[size]

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative">
        <svg
          width={icon}
          height={icon}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg"
        >
          {/* Background circle with gradient */}
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#99FFCC" />
              <stop offset="100%" stopColor="#66E6A8" />
            </linearGradient>
            <linearGradient id="linkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
          </defs>

          {/* Main circle background */}
          <circle cx="24" cy="24" r="22" fill="url(#logoGradient)" />

          {/* Chain link 1 - Left */}
          <path
            d="M16 20C16 17.2386 18.2386 15 21 15H23C25.7614 15 28 17.2386 28 20V21H25V20C25 18.8954 24.1046 18 23 18H21C19.8954 18 19 18.8954 19 20V28C19 29.1046 19.8954 30 21 30H23C24.1046 30 25 29.1046 25 28V27H28V28C28 30.7614 25.7614 33 23 33H21C18.2386 33 16 30.7614 16 28V20Z"
            fill="url(#linkGradient)"
          />

          {/* Chain link 2 - Right */}
          <path
            d="M32 28C32 30.7614 29.7614 33 27 33H25C22.2386 33 20 30.7614 20 28V27H23V28C23 29.1046 23.8954 30 25 30H27C28.1046 30 29 29.1046 29 28V20C29 18.8954 28.1046 18 27 18H25C23.8954 18 23 18.8954 23 20V21H20V20C20 17.2386 22.2386 15 25 15H27C29.7614 15 32 17.2386 32 20V28Z"
            fill="url(#linkGradient)"
          />

          {/* Dollar/Currency symbol in center */}
          <circle cx="24" cy="24" r="6" fill="url(#linkGradient)" />
          <text
            x="24"
            y="27"
            textAnchor="middle"
            fill="#99FFCC"
            fontSize="9"
            fontWeight="bold"
            fontFamily="system-ui"
          >
            $
          </text>
        </svg>
      </div>

      {showText && (
        <span className={cn("font-bold tracking-tight", text)}>
          Kash<span className="text-kash-mint">Link</span>
        </span>
      )}
    </div>
  )
}

// Simplified icon version for favicons and small spaces
export function LogoIcon({ className, size = 32 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="logoGradientIcon" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#99FFCC" />
          <stop offset="100%" stopColor="#66E6A8" />
        </linearGradient>
      </defs>

      <circle cx="24" cy="24" r="22" fill="url(#logoGradientIcon)" />

      <path
        d="M16 20C16 17.2386 18.2386 15 21 15H23C25.7614 15 28 17.2386 28 20V21H25V20C25 18.8954 24.1046 18 23 18H21C19.8954 18 19 18.8954 19 20V28C19 29.1046 19.8954 30 21 30H23C24.1046 30 25 29.1046 25 28V27H28V28C28 30.7614 25.7614 33 23 33H21C18.2386 33 16 30.7614 16 28V20Z"
        fill="#0F172A"
      />

      <path
        d="M32 28C32 30.7614 29.7614 33 27 33H25C22.2386 33 20 30.7614 20 28V27H23V28C23 29.1046 23.8954 30 25 30H27C28.1046 30 29 29.1046 29 28V20C29 18.8954 28.1046 18 27 18H25C23.8954 18 23 18.8954 23 20V21H20V20C20 17.2386 22.2386 15 25 15H27C29.7614 15 32 17.2386 32 20V28Z"
        fill="#0F172A"
      />

      <circle cx="24" cy="24" r="6" fill="#0F172A" />
      <text
        x="24"
        y="27"
        textAnchor="middle"
        fill="#99FFCC"
        fontSize="9"
        fontWeight="bold"
        fontFamily="system-ui"
      >
        $
      </text>
    </svg>
  )
}
