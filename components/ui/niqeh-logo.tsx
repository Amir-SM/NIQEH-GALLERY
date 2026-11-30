interface NiqehLogoProps {
  className?: string;
}

/**
 * Custom vector wordmark faithful to the NIQEH Gallery brand typography:
 * bold architectural pillars paired with delicate hairline stems and split-filled Q.
 */
export function NiqehLogo({ className = 'h-4 w-auto' }: NiqehLogoProps) {
  return (
    <svg
      viewBox="0 0 172 38"
      fill="none"
      className={className}
      role="img"
      aria-label="NIQEH"
    >
      {/* N */}
      <line
        x1="3"
        y1="3"
        x2="3"
        y2="33"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <polygon points="2.5,3 10.6,3 31.5,33 23.4,33" fill="currentColor" />
      <line
        x1="31"
        y1="3"
        x2="31"
        y2="33"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />

      {/* I */}
      <rect x="42" y="3" width="9.5" height="30" rx="0.4" fill="currentColor" />

      {/* Q */}
      <circle
        cx="76"
        cy="18"
        r="14.9"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <path
        d="M 74.2 3.2 A 14.9 14.9 0 0 0 74.2 32.8 Z"
        fill="currentColor"
      />
      <line
        x1="77.5"
        y1="25.5"
        x2="87.8"
        y2="35.6"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />

      {/* E */}
      <rect x="101" y="3" width="9.5" height="30" rx="0.4" fill="currentColor" />
      <line
        x1="109.5"
        y1="3.8"
        x2="128.5"
        y2="3.8"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <line
        x1="109.5"
        y1="18"
        x2="126.5"
        y2="18"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <line
        x1="109.5"
        y1="32.2"
        x2="128.5"
        y2="32.2"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />

      {/* H */}
      <rect x="139" y="3" width="9.5" height="30" rx="0.4" fill="currentColor" />
      <line
        x1="148"
        y1="18"
        x2="168"
        y2="18"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <line
        x1="168"
        y1="3"
        x2="168"
        y2="33"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  );
}
