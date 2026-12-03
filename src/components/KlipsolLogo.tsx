import React, { useId } from 'react';

interface KlipsolLogoProps {
  variant?: 'horizontal' | 'stacked';
  theme?: 'light' | 'dark';
  showTagline?: boolean;
  className?: string;
}

export const KlipsolLogo: React.FC<KlipsolLogoProps> = ({
  variant = 'horizontal',
  theme = 'light',
  showTagline = false,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const gradMainId = `klipsol-grad-main-${uid}`;
  const gradArrowId = `klipsol-grad-arrow-${uid}`;
  const gradStemId = `klipsol-grad-stem-${uid}`;

  const isDarkBg = theme === 'dark';
  const wordmarkColor = isDarkBg ? '#FFFFFF' : '#0B2249';
  const subLabelColor = isDarkBg ? '#CBD5E1' : '#64748B';
  const taglineColor = isDarkBg ? '#94A3B8' : '#1E293B';

  const IconMark = ({ sizeClass }: { sizeClass: string }) => (
    <svg
      viewBox="0 0 100 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={sizeClass}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradStemId} x1="16" y1="88" x2="38" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isDarkBg ? '#0284C7' : '#091E42'} />
          <stop offset="65%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
        <linearGradient id={gradArrowId} x1="16" y1="88" x2="90" y2="6" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isDarkBg ? '#0369A1' : '#091E42'} />
          <stop offset="40%" stopColor="#0284C7" />
          <stop offset="78%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
        <linearGradient id={gradMainId} x1="42" y1="54" x2="76" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="55%" stopColor="#0284C7" />
          <stop offset="100%" stopColor={isDarkBg ? '#1D4ED8' : '#0B2249'} />
        </linearGradient>
      </defs>

      {/* Upper-left vertical stem of "K" (separated cleanly by diagonal gap) */}
      <path
        d="M15 22H33V45L15 63V22Z"
        fill={`url(#${gradStemId})`}
      />

      {/* Circuit traces inside upper-left vertical stem */}
      <path
        d="M21 53V39L27 33"
        stroke="#67E8F9"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="27" cy="33" r="2.6" fill={isDarkBg ? '#0B2249' : '#FFFFFF'} stroke="#67E8F9" strokeWidth="1.8" />
      <path
        d="M27 48V42"
        stroke="#A5F3FC"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Floating circuit node dot at inner junction */}
      <circle cx="38" cy="40" r="2.2" fill="#22D3EE" />

      {/* Lower-right leg of "K" */}
      <path
        d="M44 55L55 44L77 88H58L44 55Z"
        fill={`url(#${gradMainId})`}
      />

      {/* Upward-right arrow shaft & sharp arrowhead */}
      <path
        d="M15 71L62 24L54 16L90 6L80 42L72 34L24 82V88H15V71Z"
        fill={`url(#${gradArrowId})`}
      />

      {/* Lower-left corner anchor block completing the base of K */}
      <path
        d="M15 80L27 80L33 88H15V80Z"
        fill={isDarkBg ? '#0284C7' : '#091E42'}
      />

      {/* Circuit trace & node inside the upward arrow shaft */}
      <path
        d="M23 75L42 56"
        stroke="#A5F3FC"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M32 75L46 61"
        stroke="#67E8F9"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="47" cy="60" r="2.5" fill={isDarkBg ? '#0B2249' : '#FFFFFF'} stroke="#67E8F9" strokeWidth="1.8" />
    </svg>
  );

  if (variant === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
        <IconMark sizeClass="w-16 h-16 mb-2" />
        <span
          className="font-['Plus_Jakarta_Sans',sans-serif] font-extrabold text-2xl tracking-tight leading-none"
          style={{ color: wordmarkColor }}
        >
          KLIPSOL
        </span>
        <span
          className="font-sans font-medium text-[11px] tracking-[0.28em] uppercase mt-1.5"
          style={{ color: subLabelColor }}
        >
          TECHNOLOGIES
        </span>
        {showTagline && (
          <span
            className="text-xs font-medium tracking-wide mt-1.5"
            style={{ color: taglineColor }}
          >
            Innovating the Future
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <IconMark sizeClass="w-9 h-9 sm:w-10 sm:h-10 shrink-0" />
      <div className="flex flex-col leading-none">
        <span
          className="font-['Plus_Jakarta_Sans',sans-serif] font-extrabold text-xl sm:text-[22px] tracking-tight"
          style={{ color: wordmarkColor }}
        >
          KLIPSOL
        </span>
        <span
          className="font-sans font-medium text-[9px] sm:text-[10px] tracking-[0.26em] uppercase mt-1"
          style={{ color: subLabelColor }}
        >
          TECHNOLOGIES
        </span>
        {showTagline && (
          <span
            className="text-[10px] font-medium tracking-wide mt-0.5"
            style={{ color: taglineColor }}
          >
            Innovating the Future
          </span>
        )}
      </div>
    </div>
  );
};
