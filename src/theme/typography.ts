import { designTokens } from './design-tokens';

const displayXLSize = designTokens.typography?.displayXL?.size || 32;

export const typography = {
  display: {
    XL: {
      fontSize: displayXLSize,
      fontWeight: '700' as const,
      lineHeight: displayXLSize * 1.2,
    },
    L: {
      fontSize: 28,
      fontWeight: '700' as const,
      lineHeight: 34,
    },
    M: {
      fontSize: 24,
      fontWeight: '600' as const,
      lineHeight: 30,
    },
    S: {
      fontSize: 20,
      fontWeight: '600' as const,
      lineHeight: 26,
    },
  },
  heading: {
    H1: {
      fontSize: 22,
      fontWeight: '600' as const,
      lineHeight: 28,
    },
    H2: {
      fontSize: 20,
      fontWeight: '600' as const,
      lineHeight: 26,
    },
    H3: {
      fontSize: 18,
      fontWeight: '600' as const,
      lineHeight: 24,
    },
    H4: {
      fontSize: 16,
      fontWeight: '600' as const,
      lineHeight: 22,
    },
  },
  body: {
    large: {
      fontSize: 16,
      fontWeight: '400' as const,
      lineHeight: 24,
    },
    medium: {
      fontSize: 14,
      fontWeight: '400' as const,
      lineHeight: 20,
    },
    small: {
      fontSize: 12,
      fontWeight: '400' as const,
      lineHeight: 18,
    },
  },
  label: {
    large: {
      fontSize: 14,
      fontWeight: '500' as const,
      lineHeight: 20,
    },
    medium: {
      fontSize: 12,
      fontWeight: '500' as const,
      lineHeight: 18,
    },
    small: {
      fontSize: 10,
      fontWeight: '500' as const,
      lineHeight: 16,
    },
  },
  button: {
    large: {
      fontSize: 16,
      fontWeight: '600' as const,
      lineHeight: 24,
    },
    medium: {
      fontSize: 14,
      fontWeight: '600' as const,
      lineHeight: 20,
    },
    small: {
      fontSize: 12,
      fontWeight: '600' as const,
      lineHeight: 18,
    },
  },
};

export type Typography = typeof typography;

