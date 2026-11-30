interface AnimatedThemeIconProps {
  isDarkMode: boolean;
}

/**
 * Standard UX convention:
 * - In Dark Mode -> shows Sun icon (action: switch to Light mode)
 * - In Light Mode -> shows Moon icon (action: switch to Dark mode)
 */
export function AnimatedThemeIcon({ isDarkMode }: AnimatedThemeIconProps) {
  return (
    <span className="relative flex h-4.5 w-4.5 items-center justify-center" aria-hidden="true">
      {/* Sun Icon (Visible in Dark Mode -> switch to Light) */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`absolute inset-0 h-4.5 w-4.5 text-amber-400 transition-all duration-300 ease-out ${
          isDarkMode
            ? 'rotate-0 scale-100 opacity-100 group-hover:rotate-[22deg] group-hover:scale-105'
            : '-rotate-45 scale-75 opacity-0'
        }`}
      >
        <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.55 1.55M17.55 17.55l1.55 1.55M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.55-1.55M17.55 6.45l1.55-1.55"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>

      {/* Moon + Minimal Star Glint (Visible in Light Mode -> switch to Dark) */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`absolute inset-0 h-4.5 w-4.5 text-slate-600 transition-all duration-300 ease-out group-hover:text-slate-900 ${
          isDarkMode
            ? 'rotate-45 scale-75 opacity-0'
            : 'rotate-0 scale-100 opacity-100 group-hover:scale-105'
        }`}
      >
        <path
          d="M19.8 14.3A7.8 7.8 0 0 1 9.7 4.2a7.9 7.9 0 1 0 10.1 10.1Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 5.2v2.1M16.45 6.25h2.1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="origin-[17.5px_6.25px] opacity-55 transition-all duration-300 ease-out group-hover:scale-115 group-hover:opacity-100"
        />
      </svg>
    </span>
  );
}
