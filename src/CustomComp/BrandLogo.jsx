import React from 'react';
import { COLORS, FONT_FAMILY, FONT_SIZE } from '../Const/Display';

/**
 * BrandLogo
 * Renders the AISAR rounded-square highway icon and wordmark.
 */
export function BrandLogo({ size = 56 }) {
  return (
    <div className="flex flex-col items-center gap-2.5 select-none">
      <div
        className="flex items-center justify-center rounded-2xl shadow-lg"
        style={{
          width: size,
          height: size,
          backgroundColor: COLORS.primaryAccent,
          boxShadow: `0 0 24px ${COLORS.cardGlow}`,
        }}
        aria-hidden="true"
      >
        {/* Highway / Road SVG Icon */}
        <svg
          width={size * 0.54}
          height={size * 0.54}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 20L8.5 4H15.5L20 20H4Z"
            fill={COLORS.primaryBg}
          />
          <path
            d="M12 6.5V9.5M12 12.5V15.5M12 18V19.5"
            stroke={COLORS.primaryAccent}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <span
        className="font-semibold tracking-[0.28em] uppercase"
        style={{
          color: COLORS.primaryText,
          fontFamily: FONT_FAMILY.heading,
          fontSize: FONT_SIZE.sm,
        }}
      >
        AISAR
      </span>
    </div>
  );
}
