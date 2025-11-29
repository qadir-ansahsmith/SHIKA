import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme';

export interface ChipProps {
  label: string;
  onPress?: () => void;
  selected?: boolean;
  variant?: 'default' | 'success' | 'error' | 'warning';
  style?: ViewStyle;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  onPress,
  selected = false,
  variant = 'default',
  style,
}) => {
  const theme = useTheme();

  const getChipStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      borderRadius: 20,
      borderWidth: 1,
    };

    if (selected) {
      baseStyle.backgroundColor = theme.colors.primary.main;
      baseStyle.borderColor = theme.colors.primary.main;
    } else {
      baseStyle.backgroundColor = theme.colors.background.paper;
      baseStyle.borderColor = theme.colors.border.default;
    }

    switch (variant) {
      case 'success':
        baseStyle.backgroundColor = selected ? theme.colors.success.main : 'transparent';
        baseStyle.borderColor = theme.colors.success.main;
        break;
      case 'error':
        baseStyle.backgroundColor = selected ? theme.colors.error.main : 'transparent';
        baseStyle.borderColor = theme.colors.error.main;
        break;
      case 'warning':
        baseStyle.backgroundColor = selected ? theme.colors.warning.main : 'transparent';
        baseStyle.borderColor = theme.colors.warning.main;
        break;
    }

    return baseStyle;
  };

  const getTextStyle = () => {
    const isSelected = selected || variant !== 'default';
    
    if (variant === 'success' || variant === 'error' || variant === 'warning') {
      return {
        color: selected ? theme.colors.primary.contrastText : theme.colors[variant].main,
        ...theme.typography.label.medium,
      };
    }

    return {
      color: selected ? theme.colors.primary.contrastText : theme.colors.text.primary,
      ...theme.typography.label.medium,
    };
  };

  if (onPress) {
    return (
      <TouchableOpacity
        style={[getChipStyle(), style]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Text style={getTextStyle()}>{label}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={[getChipStyle(), style]} disabled>
      <Text style={getTextStyle()}>{label}</Text>
    </TouchableOpacity>
  );
};

