import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

export interface SpacerProps {
  size?: number;
  horizontal?: boolean;
  style?: ViewStyle;
}

export const Spacer: React.FC<SpacerProps> = ({
  size = 16,
  horizontal = false,
  style,
}) => {
  return (
    <View
      style={[
        horizontal ? { width: size } : { height: size },
        style,
      ]}
    />
  );
};

