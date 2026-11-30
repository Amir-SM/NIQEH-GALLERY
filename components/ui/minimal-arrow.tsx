interface MinimalArrowProps {
  className?: string;
}

/**
 * Ultra-minimal precision chevron crafted on a 16×16 pixel grid
 * with non-scaling stroke for razor-sharp edges across all button and list contexts.
 */
export function MinimalArrowLeft({ className = 'h-4 w-4' }: MinimalArrowProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9.75 3.5L5.25 8L9.75 12.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function MinimalArrowRight({ className = 'h-4 w-4' }: MinimalArrowProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6.25 3.5L10.75 8L6.25 12.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
