import React from 'react';
import { Text as RNText, TextProps as RNTextProps, TextStyle } from 'react-native';
import { useTheme } from '../theme';

export type TextVariant =
  | 'displayXL'
  | 'displayL'
  | 'displayM'
  | 'displayS'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'bodyLg'
  | 'bodyMd'
  | 'bodySm'
  | 'labelLg'
  | 'labelMd'
  | 'labelSm';

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  emphasis?: 'regular' | 'medium' | 'semibold' | 'bold';
}

export const Text: React.FC<TextProps> = ({
  variant = 'bodyMd',
  style,
  emphasis = 'regular',
  ...rest
}) => {
  const theme = useTheme();

  const resolveVariantStyle = (): TextStyle => {
    switch (variant) {
      case 'displayXL':
        return theme.typography.display.XL;
      case 'displayL':
        return theme.typography.display.L;
      case 'displayM':
        return theme.typography.display.M;
      case 'displayS':
        return theme.typography.display.S;
      case 'h1':
        return theme.typography.heading.H1;
      case 'h2':
        return theme.typography.heading.H2;
      case 'h3':
        return theme.typography.heading.H3;
      case 'h4':
        return theme.typography.heading.H4;
      case 'bodyLg':
        return theme.typography.body.large;
      case 'bodyMd':
        return theme.typography.body.medium;
      case 'bodySm':
        return theme.typography.body.small;
      case 'labelLg':
        return theme.typography.label.large;
      case 'labelMd':
        return theme.typography.label.medium;
      case 'labelSm':
        return theme.typography.label.small;
      default:
        return theme.typography.body.medium;
    }
  };

  const weightOverride: TextStyle['fontWeight'] | undefined =
    emphasis === 'medium'
      ? '500'
      : emphasis === 'semibold'
      ? '600'
      : emphasis === 'bold'
      ? '700'
      : undefined;

  const baseStyle = resolveVariantStyle();

  return (
    <RNText
      style={[
        baseStyle,
        weightOverride ? { fontWeight: weightOverride } : null,
        { color: theme.colors.text.primary },
        style,
      ]}
      {...rest}
    />
  );
};


