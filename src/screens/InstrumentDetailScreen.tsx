import React, { useEffect, useState } from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { AppBar, Card, Row, Column, Button, LineChart, Chip, Text } from '../components';
import { mockApi } from '../api';
import { Instrument } from '../api/types';
import { RootStackParamList } from '../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type InstrumentDetailRouteProp = RouteProp<RootStackParamList, 'InstrumentDetail'>;
type InstrumentDetailNavigationProp = StackNavigationProp<RootStackParamList>;

export const InstrumentDetailScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const route = useRoute<InstrumentDetailRouteProp>();
  const navigation = useNavigation<InstrumentDetailNavigationProp>();
  const { instrumentId } = route.params;
  const [instrument, setInstrument] = useState<Instrument | null>(null);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '3M'>('1M');

  useEffect(() => {
    loadInstrument();
  }, [instrumentId]);

  const loadInstrument = async () => {
    try {
      const data = await mockApi.getInstrument(instrumentId);
      setInstrument(data);
    } catch (error) {
      console.error('Error loading instrument:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBuy = () => {
    if (instrument) {
      navigation.navigate('BuyFlowStep1', { instrumentId: instrument.id });
    }
  };

  const handleSell = () => {
    if (instrument) {
      navigation.navigate('SellFlowStep1', { instrumentId: instrument.id });
    }
  };

  if (loading || !instrument) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: theme.colors.background.default }]}
        edges={['top']}
      >
        <AppBar
          title={instrument?.symbol || ''}
          leftAction={
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
            </TouchableOpacity>
          }
        />
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
          <View style={[styles.skeletonCard, { backgroundColor: theme.colors.background.elevated }]} />
          <View style={[styles.skeletonChart, { backgroundColor: theme.colors.background.elevated }]} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  const isPositive = instrument.change >= 0;
  const chartData = Array.from({ length: 30 }, (_, i) => {
    const base = instrument.price - instrument.change;
    const trend = (instrument.change / 30) * (i + 1);
    return base + trend;
  });

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background.default }]}
      edges={['top']}
    >
      <AppBar
        title={instrument.symbol}
        leftAction={
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
          </TouchableOpacity>
        }
      />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Card variant="elevated">
          <Column gap={16}>
            <Text variant="h2">
              {instrument.name}
            </Text>
            <Text variant="displayXL">
              ${instrument.price.toFixed(2)}
            </Text>
            <Row justify="space-between" align="center">
              <Text variant="bodyMd" style={{ color: theme.colors.text.secondary }}>
                {t('instrument.change')}
              </Text>
              <Row gap={8} align="center">
                <Text
                  variant="bodyMd"
                  emphasis="semibold"
                  style={{
                    color: isPositive
                      ? theme.colors.market.positive
                      : theme.colors.market.negative,
                  }}
                >
                  {isPositive ? '+' : ''}
                  {instrument.change.toFixed(2)}
                </Text>
                <Text
                  variant="bodyMd"
                  emphasis="semibold"
                  style={{
                    color: isPositive
                      ? theme.colors.market.positive
                      : theme.colors.market.negative,
                  }}
                >
                  ({isPositive ? '+' : ''}
                  {instrument.changePercent.toFixed(2)}%)
                </Text>
              </Row>
            </Row>
            <Row justify="space-between" align="center">
              <Text variant="bodyMd" style={{ color: theme.colors.text.secondary }}>
                {t('instrument.volume')}
              </Text>
              <Text variant="bodyMd" emphasis="semibold">
                {instrument.volume.toLocaleString()}
              </Text>
            </Row>
          </Column>
        </Card>

        <Card variant="elevated" style={styles.chartCard}>
          <Row justify="space-between" align="center" style={{ marginBottom: 12 }}>
            <Text variant="bodyLg" emphasis="semibold">
              Price chart
            </Text>
            <Row gap={8}>
              {(['1D', '1W', '1M', '3M'] as const).map((tf) => (
                <Chip
                  key={tf}
                  label={tf}
                  selected={timeframe === tf}
                  onPress={() => setTimeframe(tf)}
                  size="small"
                />
              ))}
            </Row>
          </Row>
          <LineChart data={chartData} height={200} showGrid showDots />
        </Card>

        <View style={styles.buttonContainer}>
          <Row gap={12}>
            <Button
              title={t('instrument.buy')}
              onPress={handleBuy}
              variant="primary"
              size="large"
              style={styles.actionButton}
            />
            <Button
              title={t('instrument.sell')}
              onPress={handleSell}
              variant="outline"
              size="large"
              style={styles.actionButton}
            />
          </Row>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
  },
  price: {
    fontSize: 36,
    fontWeight: '700',
  },
  label: {
    fontSize: 14,
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
  },
  change: {
    fontSize: 16,
    fontWeight: '600',
  },
  changePercent: {
    fontSize: 16,
    fontWeight: '600',
  },
  chartCard: {
    marginTop: 16,
    padding: 16,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  buttonContainer: {
    marginTop: 24,
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
  },
  skeletonCard: {
    height: 130,
    borderRadius: 12,
    marginBottom: 16,
  },
  skeletonChart: {
    height: 220,
    borderRadius: 12,
  },
});

