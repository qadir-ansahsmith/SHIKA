import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Polyline, Line, Circle } from 'react-native-svg';
import { useTheme } from '../theme';

export interface LineChartProps {
  data: number[];
  height?: number;
  showGrid?: boolean;
  color?: string;
  fillColor?: string;
  showDots?: boolean;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CHART_PADDING = 16;

export const LineChart: React.FC<LineChartProps> = ({
  data,
  height = 120,
  showGrid = true,
  color,
  fillColor,
  showDots = false,
}) => {
  const theme = useTheme();
  const chartWidth = SCREEN_WIDTH - (CHART_PADDING * 2) - 32;
  const chartColor = color || theme.colors.primary.main;
  
  if (!data || data.length === 0) {
    return <View style={[styles.container, { height }]} />;
  }

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  
  const stepX = chartWidth / (data.length - 1 || 1);
  
  const points = data.map((value, index) => {
    const x = index * stepX;
    const normalizedValue = (value - min) / range;
    const y = height - (normalizedValue * (height - 20)) - 10;
    return `${x},${y}`;
  }).join(' ');

  const gridLines = showGrid ? Array.from({ length: 5 }, (_, i) => {
    const y = (height / 5) * i + 10;
    return (
      <Line
        key={`grid-${i}`}
        x1="0"
        y1={y}
        x2={chartWidth}
        y2={y}
        stroke={theme.colors.border.light}
        strokeWidth="1"
        strokeDasharray="4 4"
      />
    );
  }) : null;

  return (
    <View style={styles.container}>
      <Svg width={chartWidth} height={height}>
        {gridLines}
        <Polyline
          points={points}
          fill="none"
          stroke={chartColor}
          strokeWidth="2"
        />
        {showDots && data.map((value, index) => {
          const x = index * stepX;
          const normalizedValue = (value - min) / range;
          const y = height - (normalizedValue * (height - 20)) - 10;
          return (
            <Circle
              key={`dot-${index}`}
              cx={x}
              cy={y}
              r="3"
              fill={chartColor}
            />
          );
        })}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

