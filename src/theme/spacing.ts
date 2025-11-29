export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
  
  // Standard spacing units
  unit: 8,
  
  // Component-specific spacing
  screen: {
    horizontal: 16,
    vertical: 16,
  },
  card: {
    padding: 16,
    gap: 12,
  },
  button: {
    padding: 12,
    gap: 8,
  },
};

export type Spacing = typeof spacing;

