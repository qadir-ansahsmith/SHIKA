import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme';

export interface NavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

export interface NavbarProps {
  items: NavItem[];
  activeId?: string;
  onItemPress: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  items,
  activeId,
  onItemPress,
}) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background.default,
          borderTopColor: theme.colors.border.default,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <TouchableOpacity
            key={item.id}
            style={styles.item}
            onPress={() => onItemPress(item.id)}
            activeOpacity={0.7}
          >
            {item.icon && <View style={styles.icon}>{item.icon}</View>}
            <Text
              style={[
                styles.label,
                {
                  color: isActive
                    ? theme.colors.primary.main
                    : theme.colors.text.secondary,
                  fontWeight: isActive ? '600' : '400',
                },
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderTopWidth: 1,
    height: 60,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  icon: {
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
  },
});

