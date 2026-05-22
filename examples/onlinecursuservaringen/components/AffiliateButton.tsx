interface AffiliateButtonProps {
  href: string
  label: string
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

export default function AffiliateButton({
  href,
  label,
  size = 'md',
  fullWidth = false,
}: AffiliateButtonProps) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <a
      href={href}
      rel="nofollow sponsored"
      target="_blank"
      className={`
        inline-flex items-center justify-center gap-2
        ${sizeClasses[size]}
        ${fullWidth ? 'w-full' : ''}
        bg-green-600 hover:bg-green-700 active:bg-green-800
        text-white font-semibold rounded-lg
        shadow-md hover:shadow-lg
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2
      `}
    >
      <span>{label}</span>
      <svg
        className="w-4 h-4 flex-shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
        />
      </svg>
    </a>
  )
}
