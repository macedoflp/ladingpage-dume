interface ArrowUpRightIconProps {
  width?: number | string
  height?: number | string
  className?: string
}

export function ArrowUpRightIcon({
  width = 14,
  height = 14,
  className,
}: ArrowUpRightIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}
