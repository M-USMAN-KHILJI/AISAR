import React from 'react';
import { COLORS } from '../Const/Display';

/**
 * AuthCard
 * Glassmorphic authentication container with subtle cyan border glow.
 */
export function AuthCard({ children, className = '' }) {
  return (
    <div
      className={`w-full max-w-[540px] sm:w-[540px] rounded-3xl p-8 sm:p-10 backdrop-blur-xl ${className}`}
      style={{
        background: `linear-gradient(165deg, ${COLORS.secondaryBg}CC 0%, ${COLORS.primaryBg}E6 100%)`,
        border: `1px solid ${COLORS.cardBorder}`,
        boxShadow: `0 0 40px ${COLORS.cardGlow}, inset 0 1px 0 rgba(255, 255, 255, 0.1)`,
      }}
    >
      {children}
    </div>
  );
}
