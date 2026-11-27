import { COLORS, FONT_FAMILY, FONT_SIZE } from '../../../Const/Display';

export const forgetStyles = {
  pageWrapper: {
    backgroundColor: COLORS.primaryBg,
    fontFamily: FONT_FAMILY.sans,
    color: COLORS.primaryText,
  },
  overlay: {
    background:
      'linear-gradient(90deg, rgba(24, 24, 48, 0.72) 0%, rgba(24, 24, 48, 0.25) 55%, rgba(24, 24, 48, 0.15) 100%)',
  },
  heading: {
    color: COLORS.primaryText,
    fontFamily: FONT_FAMILY.heading,
    fontSize: FONT_SIZE['3xl'],
  },
  headingAccent: {
    color: COLORS.primaryAccent,
  },
  subtitle: {
    color: COLORS.secondaryText,
    fontSize: FONT_SIZE.sm,
  },
  dividerLine: {
    background: `linear-gradient(90deg, transparent, ${COLORS.surface}, transparent)`,
  },
  dividerDot: {
    backgroundColor: COLORS.primaryAccent,
    boxShadow: `0 0 10px ${COLORS.primaryAccent}`,
  },
  orText: {
    color: COLORS.secondaryText,
    fontSize: FONT_SIZE.xs,
  },
  footerText: {
    color: COLORS.secondaryText,
    fontSize: FONT_SIZE.xs,
  },
  heroTitle: {
    color: COLORS.primaryText,
    fontFamily: FONT_FAMILY.heading,
  },
  heroAccent: {
    color: COLORS.primaryAccent,
  },
  heroUnderline: {
    backgroundColor: COLORS.primaryAccent,
  },
};
