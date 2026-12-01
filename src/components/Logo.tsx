type LogoMarkProps = { size?: number; className?: string };

/** Chaska Play brand mark: a rounded tile with a play glyph and a spark. */
export function LogoMark({ size = 36, className }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="cp-g" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF2D55" />
          <stop offset="0.55" stopColor="#FF5A36" />
          <stop offset="1" stopColor="#FFB020" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#cp-g)" />
      <path
        d="M19 14.8c0-1.6 1.7-2.5 3-1.7l13.4 8.4c1.3.8 1.3 2.6 0 3.4L22 33.3c-1.3.8-3-.1-3-1.7V14.8Z"
        fill="#fff"
      />
      <path d="M12 12.5l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2 1.2-2.8Z" fill="#fff" opacity=".9" />
    </svg>
  );
}

type LogoProps = { size?: number; className?: string; textClassName?: string };

export function Logo({ size = 34, className = "", textClassName = "text-xl" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={size} />
      <span className={`font-semibold tracking-tight leading-none ${textClassName}`}>
        Chaska<span className="brand-text">Play</span>
      </span>
    </span>
  );
}
