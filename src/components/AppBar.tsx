import React, { ReactNode } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { useTheme } from '../theme';

export interface AppBarProps {
  title?: string;
  leftAction?: ReactNode;
  rightAction?: ReactNode;
  transparent?: boolean;
}

export const AppBar: React.FC<AppBarProps> = ({
  title,
  leftAction,
  rightAction,
  transparent = false,
}) => {
  const theme = useTheme();

  return (
    <>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={transparent ? 'transparent' : theme.colors.background.default}
      />
      <View
        style={[
          styles.container,
          {
            backgroundColor: transparent ? 'transparent' : theme.colors.background.default,
            borderBottomColor: theme.colors.border.light,
          },
        ]}
      >
        <View style={styles.content}>
          {leftAction && <View style={styles.left}>{leftAction}</View>}
          
          {title && (
            <Text
              style={[
                styles.title,
                {
                  color: theme.colors.text.primary,
                },
              ]}
              numberOfLines={1}
            >
              {title}
            </Text>
          )}
          
          {rightAction && <View style={styles.right}>{rightAction}</View>}
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    zIndex: 1000,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal: 16,
  },
  left: {
    minWidth: 40,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginHorizontal: 16,
  },
  right: {
    minWidth: 40,
    alignItems: 'flex-end',
  },
});

