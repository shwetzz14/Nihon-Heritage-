interface PatternDividerProps {
  variant?: 'seigaiha' | 'asanoha';
  label?: string;
}

export function JapanesePatternDivider({
  variant = 'seigaiha',
  label,
}: PatternDividerProps) {
  return (
    <div
      className="mx-auto flex w-full max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8"
      aria-hidden={label ? undefined : true}
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D5C9B1] to-[#C6B694] dark:via-[#353028] dark:to-[#4A4235]" />

      <div className="flex items-center gap-3 text-[#A88B56] dark:text-[#C4A86E]">
        {variant === 'seigaiha' ? (
          /* Delicate Seigaiha (Concentric Wave) archival motif */
          <svg
            viewBox="0 0 120 20"
            className="h-5 w-28 opacity-75"
            fill="none"
            aria-hidden="true"
          >
            {[20, 60, 100].map((cx) => (
              <g key={cx}>
                <path
                  d={`M${cx - 18} 19 A18 18 0 0 1 ${cx + 18} 19`}
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d={`M${cx - 12} 19 A12 12 0 0 1 ${cx + 12} 19`}
                  stroke="currentColor"
                  strokeWidth="0.9"
                  strokeOpacity="0.7"
                />
                <path
                  d={`M${cx - 6} 19 A6 6 0 0 1 ${cx + 6} 19`}
                  stroke="currentColor"
                  strokeWidth="0.8"
                  strokeOpacity="0.5"
                />
              </g>
            ))}
            {[40, 80].map((cx) => (
              <g key={`sub-${cx}`}>
                <path
                  d={`M${cx - 14} 12 A14 14 0 0 1 ${cx + 14} 12`}
                  stroke="currentColor"
                  strokeWidth="0.85"
                  strokeOpacity="0.45"
                />
                <path
                  d={`M${cx - 7} 12 A7 7 0 0 1 ${cx + 7} 12`}
                  stroke="currentColor"
                  strokeWidth="0.75"
                  strokeOpacity="0.35"
                />
              </g>
            ))}
          </svg>
        ) : (
          /* Delicate Asanoha (Hemp Leaf) geometric archival motif */
          <svg
            viewBox="0 0 108 20"
            className="h-5 w-24 opacity-75"
            fill="none"
            aria-hidden="true"
          >
            {[18, 54, 90].map((cx) => (
              <g key={cx}>
                <polygon
                  points={`${cx},2 ${cx + 12},10 ${cx},18 ${cx - 12},10`}
                  stroke="currentColor"
                  strokeWidth="0.95"
                />
                <line x1={cx} y1="2" x2={cx} y2="18" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.7" />
                <line x1={cx - 12} y1="10" x2={cx + 12} y2="10" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.7" />
                <line x1={cx - 6} y1="6" x2={cx + 6} y2="14" stroke="currentColor" strokeWidth="0.65" strokeOpacity="0.45" />
                <line x1={cx + 6} y1="6" x2={cx - 6} y2="14" stroke="currentColor" strokeWidth="0.65" strokeOpacity="0.45" />
              </g>
            ))}
          </svg>
        )}

        {label && (
          <span className="font-mono-num text-[11px] tracking-widest text-[#8B7347] dark:text-[#C4A86E] whitespace-nowrap">
            {label}
          </span>
        )}
      </div>

      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D5C9B1] to-[#C6B694] dark:via-[#353028] dark:to-[#4A4235]" />
    </div>
  );
}
