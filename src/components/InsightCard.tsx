import React, { ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../theme';
import { Card } from './Card';

export interface InsightCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  change?: number;
  changePercent?: number;
  icon?: ReactNode;
  trend?: 'up' | 'down' | 'neutral';
}

export const InsightCard: React.FC<InsightCardProps> = ({
  title,
  value,
  subtitle,
  change,
  changePercent,
  icon,
  trend,
}) => {
  const theme = useTheme();

  const getTrendColor = () => {
    if (trend === 'up') return theme.colors.market.positive;
    if (trend === 'down') return theme.colors.market.negative;
    return theme.colors.market.neutral;
  };

  const formatChange = (val: number) => {
    const sign = val >= 0 ? '+' : '';
    return `${sign}${val.toFixed(2)}`;
  };

  return (
    <Card variant="elevated">
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.colors.text.secondary }]}>
            {title}
          </Text>
          {icon && <View>{icon}</View>}
        </View>
        
        <Text style={[styles.value, { color: theme.colors.text.primary }]}>
          {typeof value === 'number' ? value.toLocaleString() : value}
        </Text>
        
        {(subtitle || change !== undefined || changePercent !== undefined) && (
          <View style={styles.footer}>
            {subtitle && (
              <Text style={[styles.subtitle, { color: theme.colors.text.secondary }]}>
                {subtitle}
              </Text>
            )}
            {(change !== undefined || changePercent !== undefined) && (
              <View style={styles.changeContainer}>
                {change !== undefined && (
                  <Text style={[styles.change, { color: getTrendColor() }]}>
                    {formatChange(change)}
                  </Text>
                )}
                {changePercent !== undefined && (
                  <Text style={[styles.changePercent, { color: getTrendColor() }]}>
                    ({formatChange(changePercent)}%)
                  </Text>
                )}
              </View>
            )}
          </View>
        )}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 12,
    fontWeight: '500',
  },
  value: {
    fontSize: 24,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subtitle: {
    fontSize: 12,
  },
  changeContainer: {
    flexDirection: 'row',
    gap: 4,
  },
  change: {
    fontSize: 12,
    fontWeight: '600',
  },
  changePercent: {
    fontSize: 12,
    fontWeight: '600',
  },
});

