import { colors, Colors } from './colors';
import { spacing, Spacing } from './spacing';
import { typography, Typography } from './typography';
import { shadows, Shadows } from './shadows';

export interface Theme {
  colors: Colors;
  spacing: Spacing;
  typography: Typography;
  shadows: Shadows;
}

export const theme: Theme = {
  colors,
  spacing,
  typography,
  shadows,
};

export * from './colors';
export * from './spacing';
export * from './typography';
export * from './shadows';
export * from './ThemeProvider';

