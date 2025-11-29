import { designTokens } from './design-tokens';

// Primary colors from design tokens
const primaryOrange = designTokens.color?.primary?.orange || '#FF7A1A';

export const colors = {
  // Primary palette from design tokens
  primary: {
    main: primaryOrange,
    light: '#FF9A4D',
    dark: '#E65F00',
    contrastText: '#FFFFFF',
  },
  
  // Semantic colors for financial app
  success: {
    main: '#10B981',
    light: '#34D399',
    dark: '#059669',
  },
  error: {
    main: '#EF4444',
    light: '#F87171',
    dark: '#DC2626',
  },
  warning: {
    main: '#F59E0B',
    light: '#FBBF24',
    dark: '#D97706',
  },
  info: {
    main: '#3B82F6',
    light: '#60A5FA',
    dark: '#2563EB',
  },
  
  // Neutral palette
  background: {
    default: '#FFFFFF',
    paper: '#F9FAFB',
    elevated: '#FFFFFF',
  },
  text: {
    primary: '#111827',
    secondary: '#6B7280',
    disabled: '#9CA3AF',
    inverse: '#FFFFFF',
  },
  border: {
    default: '#E5E7EB',
    light: '#F3F4F6',
    dark: '#D1D5DB',
  },
  divider: '#E5E7EB',
  
  // Market colors
  market: {
    positive: '#10B981',
    negative: '#EF4444',
    neutral: '#6B7280',
  },
};

export type Colors = typeof colors;

