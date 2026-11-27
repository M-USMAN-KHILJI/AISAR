/**
 * Global Design Tokens & Theme Configuration
 * Centralized colors, typography, spacing, and shadows for the AISAR application.
 */

export const COLORS = {
  primaryBg: '#181830',       // Dark navy / charcoal
  secondaryBg: '#202840',     // Slate navy
  surface: '#303850',         // Soft blue-grey
  primaryAccent: '#68C8F0',   // Light cyan blue
  primaryText: '#F8F8F8',     // Off-white
  secondaryText: '#B8B8C8',   // Muted grey

  // Derived / UI state tokens
  cardBg: 'rgba(24, 24, 48, 0.72)',
  cardBorder: 'rgba(104, 200, 240, 0.45)',
  cardGlow: 'rgba(104, 200, 240, 0.22)',
  inputBg: 'rgba(48, 56, 80, 0.55)',
  inputBorder: 'rgba(184, 184, 200, 0.16)',
  inputFocusBorder: '#68C8F0',
  buttonTextDark: '#181830',
  outlineBorder: 'rgba(184, 184, 200, 0.28)',
};

export const FONT_FAMILY = {
  sans: "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  heading: "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  mono: "ui-monospace, SFMono-Regular, Consolas, monospace",
};

export const FONT_SIZE = {
  xs: '0.75rem',      // 12px
  sm: '0.875rem',     // 14px
  base: '1rem',       // 16px
  lg: '1.125rem',     // 18px
  xl: '1.25rem',      // 20px
  '2xl': '1.5rem',    // 24px
  '3xl': '1.875rem',  // 30px
  '4xl': '2.25rem',   // 36px
};

export const RADII = {
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
  '2xl': '1.5rem',
  full: '9999px',
};

const Display = {
  COLORS,
  FONT_FAMILY,
  FONT_SIZE,
  RADII,
};

export default Display;
