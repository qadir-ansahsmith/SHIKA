import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

export interface ColumnProps {
  children: ReactNode;
  align?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
  justify?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
  gap?: number;
  style?: ViewStyle;
}

export const Column: React.FC<ColumnProps> = ({
  children,
  align = 'stretch',
  justify = 'flex-start',
  gap = 0,
  style,
}) => {
  return (
    <View
      style={[
        styles.column,
        {
          alignItems: align,
          justifyContent: justify,
          gap,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  column: {
    flexDirection: 'column',
  },
});

