import React, { useEffect, useState } from 'react';
import { ScrollView, View, StyleSheet, RefreshControl, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { useCountry } from '../context/CountryProvider';
import {
  AppBar,
  InsightCard,
  Card,
  Row,
  Column,
  Spacer,
  Button,
  CountryFlagChip,
  Chip,
  Text,
} from '../components';
import { mockApi } from '../api';
import { Portfolio, Instrument } from '../api/types';
import { LineChart } from '../components/LineChart';
import { RootStackParamList } from '../navigation/types';
import {
  getTodayMarkets,
  getCountryExposure,
  getCountryByCode,
  formatCurrency,
  AFRICAN_COUNTRIES,
} from '../utils/africaData';

type HomeNavigationProp = StackNavigationProp<RootStackParamList>;

export const HomeDashboard: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { country } = useCountry();
  const navigation = useNavigation<HomeNavigationProp>();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [trending, setTrending] = useState<Instrument[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  
  // Africa-specific data
  const localMarkets = getTodayMarkets().slice(0, 3);
  const countryExposure = getCountryExposure();
  
  // Mock exchange rate (in real app, this would come from API)
  const exchangeRateToUSD = 12.5; // Example: 1 USD = 12.5 GHS

  const loadData = async () => {
    try {
      const [portfolioData, marketData] = await Promise.all([
        mockApi.getPortfolio(),
        mockApi.getMarketData(),
      ]);
      setPortfolio(portfolioData);
      setTrending(marketData.trending);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const chartData = portfolio
    ? Array.from({ length: 30 }, (_, i) => {
        const base = portfolio.totalValue - portfolio.todayChange;
        const trend = (portfolio.todayChange / 30) * (i + 1);
        return base + trend;
      })
    : [];

  if (loading) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: theme.colors.background.default }]}
        edges={['top']}
      >
        <AppBar title={t('app.name')} />
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          <Column gap={16}>
            <View style={[styles.skeletonCard, { backgroundColor: theme.colors.background.elevated }]} />
            <View style={[styles.skeletonCard, { backgroundColor: theme.colors.background.elevated }]} />
            <View style={[styles.skeletonCard, { backgroundColor: theme.colors.background.elevated }]} />
          </Column>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background.default }]} edges={['top']}>
      <AppBar title={t('app.name')} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Base Currency Display */}
        <Row justify="flex-start" align="center">
          <CountryFlagChip flag={country.flag} currency={country.currency} />
        </Row>

        <Spacer size={16} />

        {portfolio && (
          <>
            <Card variant="elevated">
              <Column gap={8}>
                <Row justify="space-between" align="center">
                  <Text variant="labelMd" style={{ color: theme.colors.text.secondary }}>
                    {t('portfolio.totalValue')}
                  </Text>
                </Row>
                <Text variant="displayXL">
                  {formatCurrency(portfolio.totalValue * exchangeRateToUSD, country)}
                </Text>
                <Row justify="space-between" align="center">
                  <Text variant="bodyMd" style={{ color: theme.colors.text.secondary }}>
                    {t('portfolio.todayChange')}
                  </Text>
                  <Text
                    variant="bodyMd"
                    emphasis="semibold"
                    style={{
                      color:
                        portfolio.todayChange >= 0
                          ? theme.colors.market.positive
                          : theme.colors.market.negative,
                    }}
                  >
                    {portfolio.todayChange >= 0 ? '+' : ''}
                    {formatCurrency(portfolio.todayChange * exchangeRateToUSD, country)} ({portfolio.todayChangePercent >= 0 ? '+' : ''}
                    {portfolio.todayChangePercent.toFixed(2)}%)
                  </Text>
                </Row>
                {chartData.length > 0 && (
                  <>
                    <Spacer size={16} />
                    <LineChart data={chartData} height={100} showGrid />
                  </>
                )}
                
                <Spacer size={16} />
                
                {/* Deposit/Withdraw Actions */}
                <Row gap={12}>
                  <Button
                    title="Deposit"
                    onPress={() => navigation.navigate('DepositScreen')}
                    variant="primary"
                    size="medium"
                    style={styles.actionButton}
                  />
                  <Button
                    title="Withdraw"
                    onPress={() => navigation.navigate('WithdrawScreen')}
                    variant="outline"
                    size="medium"
                    style={styles.actionButton}
                  />
                </Row>
              </Column>
            </Card>
          </>
        )}

        <Spacer size={16} />

        {/* Portfolio Holdings */}
        {portfolio && portfolio.holdings.length > 0 && (
          <>
            <Text variant="h2">
              Your Portfolio
            </Text>
            <Spacer size={12} />
            {portfolio.holdings.map((holding) => (
              <TouchableOpacity
                key={holding.instrumentId}
                onPress={() => navigation.navigate('InstrumentDetail', { instrumentId: holding.instrumentId })}
                activeOpacity={0.7}
              >
                <Card variant="outlined" style={styles.instrumentCard}>
                  <Row justify="space-between" align="center">
                    <Column>
                      <Text variant="bodyLg" emphasis="semibold">
                        {holding.symbol}
                      </Text>
                      <Text variant="caption" style={{ color: theme.colors.text.secondary }}>
                        {holding.quantity.toFixed(4)} shares
                      </Text>
                    </Column>
                    <Column align="flex-end">
                      <Text variant="bodyLg" emphasis="semibold">
                        {formatCurrency(holding.value * exchangeRateToUSD, country)}
                      </Text>
                      <Text
                        variant="caption"
                        style={{
                          color:
                            holding.change >= 0
                              ? theme.colors.market.positive
                              : theme.colors.market.negative,
                        }}
                      >
                        {holding.change >= 0 ? '+' : ''}
                        {formatCurrency(holding.change * exchangeRateToUSD, country)} ({holding.changePercent >= 0 ? '+' : ''}
                        {holding.changePercent.toFixed(2)}%)
                      </Text>
                    </Column>
                  </Row>
                </Card>
              </TouchableOpacity>
            ))}
            <Spacer size={16} />
          </>
        )}

        {/* AI Insight Strip */}
        <TouchableOpacity
          onPress={() => navigation.navigate('InsightDetail', { insightId: 'ai-insight-1' })}
          activeOpacity={0.7}
        >
          <Card variant="elevated" style={styles.insightCard}>
            <Row gap={12} align="center">
              <Text style={styles.insightIcon}>🤖</Text>
              <Column flex={1}>
                <Text variant="bodyLg" emphasis="semibold">
                  AI Insight: Market Analysis
                </Text>
                <Text variant="caption" style={{ color: theme.colors.text.secondary }}>
                  Get personalized investment recommendations
                </Text>
              </Column>
              <Text style={[styles.insightArrow, { color: theme.colors.primary.main }]}>→</Text>
            </Row>
          </Card>
        </TouchableOpacity>

        <Spacer size={16} />

        {/* Local markets today strip */}
        <Card variant="outlined">
          <Column gap={8}>
            <Text variant="labelMd" style={{ color: theme.colors.text.secondary }}>
              Local markets today
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <Row gap={16}>
                {localMarkets.map((market) => {
                  const marketCountry = getCountryByCode(market.countryCode);
                  if (!marketCountry) return null;
                  const isPositive = market.changePercent >= 0;
                  return (
                    <Row key={market.countryCode} gap={8} align="center">
                      <Text style={styles.marketFlag}>{marketCountry.flag}</Text>
                      <Column>
                        <Text
                          variant="bodySm"
                          emphasis="semibold"
                          style={{ color: theme.colors.text.primary }}
                        >
                          {marketCountry.name}
                        </Text>
                        <Text
                          variant="caption"
                          style={{
                            color: isPositive
                              ? theme.colors.market.positive
                              : theme.colors.market.negative,
                          }}
                        >
                          {isPositive ? '+' : ''}
                          {market.changePercent.toFixed(1)}%
                        </Text>
                      </Column>
                    </Row>
                  );
                })}
              </Row>
            </ScrollView>
          </Column>
        </Card>

        <Spacer size={16} />

        {/* Your exposure by country */}
        <Card variant="outlined">
          <Column gap={12}>
            <Text variant="labelMd" style={{ color: theme.colors.text.secondary }}>
              Your exposure by country
            </Text>
            <Row wrap gap={8}>
              {countryExposure.map((exposure) => {
                const exposureCountry = getCountryByCode(exposure.countryCode);
                if (!exposureCountry) return null;
                return (
                  <Chip
                    key={exposure.countryCode}
                    label={`${exposureCountry.flag} ${exposureCountry.name} ${exposure.percentage}%`}
                    variant="default"
                    style={styles.exposureChip}
                  />
                );
              })}
            </Row>
          </Column>
        </Card>

        <Spacer size={16} />

        {/* Funding methods teaser */}
        <Card variant="outlined">
          <Column gap={12}>
            <Text variant="labelMd" style={{ color: theme.colors.text.secondary }}>
              Funding methods
            </Text>
            <Row gap={16} align="center">
              <Text style={styles.mobileMoneyIcon}>📱</Text>
              <Text style={styles.mobileMoneyIcon}>💳</Text>
              <Text style={styles.mobileMoneyIcon}>🏦</Text>
              <Column flex={1}>
                <Text variant="bodyMd" emphasis="semibold">
                  MTN • M-Pesa • Airtel Money
                </Text>
                <Text variant="caption" style={{ color: theme.colors.text.secondary }}>
                  Quick deposits via mobile money
                </Text>
              </Column>
            </Row>
          </Column>
        </Card>

        <Spacer size={24} />

        <Text variant="h2">
          {t('markets.trending')}
        </Text>
        <Spacer size={12} />

        {trending.map((instrument) => (
          <TouchableOpacity
            key={instrument.id}
            onPress={() => navigation.navigate('InstrumentDetail', { instrumentId: instrument.id })}
            activeOpacity={0.7}
          >
            <Card variant="outlined" style={styles.instrumentCard}>
              <Row justify="space-between" align="center">
                <Column>
                  <Text variant="bodyLg" emphasis="semibold">
                    {instrument.symbol}
                  </Text>
                  <Text variant="caption" style={{ color: theme.colors.text.secondary }}>
                    {instrument.name}
                  </Text>
                </Column>
                <Column align="flex-end">
                  <Text variant="bodyLg" emphasis="semibold">
                    ${instrument.price.toFixed(2)}
                  </Text>
                  <Text
                    variant="caption"
                    style={{
                      color:
                        instrument.change >= 0
                          ? theme.colors.market.positive
                          : theme.colors.market.negative,
                    }}
                  >
                    {instrument.change >= 0 ? '+' : ''}
                    {instrument.change.toFixed(2)} ({instrument.changePercent >= 0 ? '+' : ''}
                    {instrument.changePercent.toFixed(2)}%)
                  </Text>
                </Column>
              </Row>
            </Card>
          </TouchableOpacity>
        ))}

        <Spacer size={32} />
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
  instrumentCard: {
    marginBottom: 12,
  },
  instrumentSymbol: {
    fontSize: 16,
    fontWeight: '600',
  },
  instrumentName: {
    fontSize: 12,
    marginTop: 2,
  },
  instrumentPrice: {
    fontSize: 16,
    fontWeight: '600',
  },
  instrumentChange: {
    fontSize: 12,
    marginTop: 2,
  },
  marketFlag: {
    fontSize: 20,
  },
  marketName: {
    fontSize: 12,
    fontWeight: '600',
  },
  marketChange: {
    fontSize: 12,
    fontWeight: '600',
  },
  exposureChip: {
    marginBottom: 4,
  },
  mobileMoneyIcon: {
    fontSize: 24,
  },
  fundingText: {
    fontSize: 14,
    fontWeight: '600',
  },
  fundingSubtext: {
    fontSize: 12,
  },
  actionButton: {
    flex: 1,
  },
  insightCard: {
    backgroundColor: '#FFF8F0',
  },
  insightIcon: {
    fontSize: 28,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  insightSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  insightArrow: {
    fontSize: 20,
    fontWeight: '600',
  },
  skeletonCard: {
    height: 140,
    borderRadius: 12,
  },
});

