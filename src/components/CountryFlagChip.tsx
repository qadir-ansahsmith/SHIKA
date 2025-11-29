import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme';

export interface CountryFlagChipProps {
  flag: string;
  currency: string;
  style?: ViewStyle;
}

export const CountryFlagChip: React.FC<CountryFlagChipProps> = ({
  flag,
  currency,
  style,
}) => {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background.paper,
          borderColor: theme.colors.border.default,
        },
        style,
      ]}
    >
      <Text style={styles.flag}>{flag}</Text>
      <Text style={[styles.currency, { color: theme.colors.text.primary }]}>
        {currency}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    gap: 6,
  },
  flag: {
    fontSize: 16,
  },
  currency: {
    fontSize: 14,
    fontWeight: '600',
  },
});

