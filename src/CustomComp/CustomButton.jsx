import React from 'react';
import { COLORS, FONT_FAMILY, FONT_SIZE } from '../Const/Display';

/**
 * CustomButton
 * Pill-shaped button supporting 'primary' (solid cyan) and 'outline' variants.
 */
export function CustomButton({
  children,
  variant = 'primary',
  type = 'button',
  onClick,
  icon,
  iconRight,
  disabled = false,
  className = '',
}) {
  const isPrimary = variant === 'primary';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 py-3.5 font-semibold whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      style={{
        backgroundColor: isPrimary ? COLORS.primaryAccent : 'transparent',
        color: isPrimary ? COLORS.buttonTextDark : COLORS.primaryText,
        border: isPrimary ? 'none' : `1px solid ${COLORS.outlineBorder}`,
        fontFamily: FONT_FAMILY.sans,
        fontSize: FONT_SIZE.sm,
        boxShadow: isPrimary ? `0 8px 24px ${COLORS.cardGlow}` : 'none',
      }}
    >
      {icon && (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="inline-flex items-center gap-2">{children}</span>
      {iconRight && (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {iconRight}
        </span>
      )}
    </button>
  );
}
