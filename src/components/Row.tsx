import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle, FlexAlignType } from 'react-native';

export interface RowProps {
  children: ReactNode;
  align?: FlexAlignType;
  justify?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
  gap?: number;
  style?: ViewStyle;
  wrap?: boolean;
}

export const Row: React.FC<RowProps> = ({
  children,
  align = 'center',
  justify = 'flex-start',
  gap = 0,
  style,
  wrap = false,
}) => {
  return (
    <View
      style={[
        styles.row,
        {
          alignItems: align,
          justifyContent: justify,
          gap,
          flexWrap: wrap ? 'wrap' : 'nowrap',
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
});

