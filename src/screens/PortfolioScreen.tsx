import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { useCountry } from '../context/CountryProvider';
import { AppBar, Card, Row, Column, Spacer, Chip } from '../components';
import { mockApi } from '../api';
import { Portfolio, Holding } from '../api/types';
import { RootStackParamList } from '../navigation/types';
import { getCountryByCode, formatCurrency } from '../utils/africaData';
import { getCountryBreakdown, getSectorBreakdown } from '../api/mockPortfolioData';

type PortfolioNavigationProp = StackNavigationProp<RootStackParamList>;

interface HoldingWithSector extends Holding {
  sector: string;
  countryCode: string;
}

const getSectorFromSymbol = (symbol: string): string => {
  if (symbol.includes('GTB') || symbol.includes('ACCESS') || symbol === 'GCB' || symbol === 'EQTY' || symbol === 'SBK' || symbol === 'KCB') {
    return 'Banks';
  }
  if (symbol.includes('MTN') || symbol === 'SAFCOM') {
    return 'Telcos & Mobile Money';
  }
  if (symbol === 'BAMB') {
    return 'Infrastructure';
  }
  return 'Other';
};

const getCountryFromSymbol = (symbol: string): string => {
  if (symbol === 'GTB' || symbol === 'ACCESS' || symbol === 'MTNN') {
    return 'NG';
  }
  if (symbol === 'SAFCOM' || symbol === 'EQTY') {
    return 'KE';
  }
  if (symbol === 'MTN' || symbol === 'SBK') {
    return 'ZA';
  }
  return 'GH';
};

export const PortfolioScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { country } = useCountry();
  const navigation = useNavigation<PortfolioNavigationProp>();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const exchangeRateToUSD = 12.5;

  useEffect(() => {
    loadPortfolio();
  }, []);

  const loadPortfolio = async () => {
    try {
      const data = await mockApi.getPortfolio();
      setPortfolio(data);
    } catch (error) {
      console.error('Error loading portfolio:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !portfolio) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: theme.colors.background.default }]}
        edges={['top']}
      >
        <AppBar title={t('portfolio.title')} />
        <View style={styles.loadingContainer}>
          <Text style={{ color: theme.colors.text.secondary }}>{t('common.loading')}</Text>
        </View>
      </SafeAreaView>
    );
  }

  const holdingsWithMetadata: HoldingWithSector[] = portfolio.holdings.map((holding) => ({
    ...holding,
    sector: getSectorFromSymbol(holding.symbol),
    countryCode: getCountryFromSymbol(holding.symbol),
  }));

  const countryBreakdown = getCountryBreakdown(portfolio.holdings);
  const sectorBreakdown = getSectorBreakdown(portfolio.holdings);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background.default }]}
      edges={['top']}
    >
      <AppBar title={t('portfolio.title')} />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {/* Portfolio Summary */}
        <Card variant="elevated">
          <Column gap={8}>
            <Text style={[styles.summaryLabel, { color: theme.colors.text.secondary }]}>
              Total Portfolio Value
            </Text>
            <Text style={[styles.summaryValue, { color: theme.colors.text.primary }]}>
              {formatCurrency(portfolio.totalValue * exchangeRateToUSD, country)}
            </Text>
            <Row justify="space-between" align="center">
              <Text style={[styles.changeLabel, { color: theme.colors.text.secondary }]}>
                Today's Change
              </Text>
              <Text
                style={[
                  styles.changeValue,
                  {
                    color:
                      portfolio.todayChange >= 0
                        ? theme.colors.market.positive
                        : theme.colors.market.negative,
                  },
                ]}
              >
                {portfolio.todayChange >= 0 ? '+' : ''}
                {formatCurrency(portfolio.todayChange * exchangeRateToUSD, country)} (
                {portfolio.todayChangePercent >= 0 ? '+' : ''}
                {portfolio.todayChangePercent.toFixed(2)}%)
              </Text>
            </Row>
          </Column>
        </Card>

        <Spacer size={24} />

        {/* Holdings Section */}
        <Text style={[styles.sectionHeader, { color: theme.colors.text.primary }]}>
          Holdings
        </Text>
        <Spacer size={12} />

        {holdingsWithMetadata.map((holding) => {
          const countryInfo = getCountryByCode(holding.countryCode);
          const isPositive = holding.change >= 0;

          return (
            <TouchableOpacity
              key={holding.instrumentId}
              onPress={() => navigation.navigate('InstrumentDetail', { instrumentId: holding.instrumentId })}
              activeOpacity={0.7}
            >
              <Card variant="outlined" style={styles.holdingCard}>
                <Row justify="space-between" align="flex-start">
                  <Column flex={1}>
                    <Row gap={8} align="center">
                      <Text style={[styles.symbol, { color: theme.colors.text.primary }]}>
                        {holding.symbol}
                      </Text>
                      {countryInfo && <Text style={styles.flag}>{countryInfo.flag}</Text>}
                    </Row>
                    <Text style={[styles.name, { color: theme.colors.text.secondary }]}>
                      {holding.name}
                    </Text>
                    <Spacer size={4} />
                    <Chip
                      label={holding.sector}
                      variant="default"
                      style={styles.sectorChip}
                    />
                  </Column>
                  <Column align="flex-end">
                    <Text style={[styles.value, { color: theme.colors.text.primary }]}>
                      {formatCurrency(holding.value * exchangeRateToUSD, country)}
                    </Text>
                    <Text style={[styles.quantity, { color: theme.colors.text.secondary }]}>
                      {holding.quantity.toFixed(2)} shares
                    </Text>
                    <Spacer size={4} />
                    <Row gap={4} align="center">
                      <Text
                        style={[
                          styles.pl,
                          {
                            color: isPositive
                              ? theme.colors.market.positive
                              : theme.colors.market.negative,
                          },
                        ]}
                      >
                        {isPositive ? '+' : ''}
                        {formatCurrency(holding.change * exchangeRateToUSD, country)}
                      </Text>
                      <Text
                        style={[
                          styles.plPercent,
                          {
                            color: isPositive
                              ? theme.colors.market.positive
                              : theme.colors.market.negative,
                          },
                        ]}
                      >
                        ({isPositive ? '+' : ''}
                        {holding.changePercent.toFixed(2)}%)
                      </Text>
                    </Row>
                  </Column>
                </Row>
              </Card>
            </TouchableOpacity>
          );
        })}

        <Spacer size={24} />

        {/* Country Breakdown */}
        <Text style={[styles.sectionHeader, { color: theme.colors.text.primary }]}>
          By Country
        </Text>
        <Spacer size={12} />

        <Card variant="outlined">
          <Column gap={12}>
            {countryBreakdown.map((item) => {
              const countryInfo = getCountryByCode(item.countryCode);
              if (!countryInfo) return null;
              return (
                <View key={item.countryCode}>
                  <Row justify="space-between" align="center">
                    <Row gap={8} align="center">
                      <Text style={styles.flag}>{countryInfo.flag}</Text>
                      <Text style={[styles.breakdownLabel, { color: theme.colors.text.primary }]}>
                        {countryInfo.name}
                      </Text>
                    </Row>
                    <Column align="flex-end">
                      <Text style={[styles.breakdownValue, { color: theme.colors.text.primary }]}>
                        {formatCurrency(item.value * exchangeRateToUSD, country)}
                      </Text>
                      <Text style={[styles.breakdownPercent, { color: theme.colors.text.secondary }]}>
                        {item.percentage.toFixed(1)}%
                      </Text>
                    </Column>
                  </Row>
                  {item !== countryBreakdown[countryBreakdown.length - 1] && (
                    <View style={[styles.divider, { backgroundColor: theme.colors.border.default }]} />
                  )}
                </View>
              );
            })}
          </Column>
        </Card>

        <Spacer size={24} />

        {/* Sector Breakdown */}
        <Text style={[styles.sectionHeader, { color: theme.colors.text.primary }]}>
          By Sector
        </Text>
        <Spacer size={12} />

        <Card variant="outlined">
          <Column gap={12}>
            {sectorBreakdown.map((item, index) => (
              <View key={item.sector}>
                <Row justify="space-between" align="center">
                  <Text style={[styles.breakdownLabel, { color: theme.colors.text.primary }]}>
                    {item.sector}
                  </Text>
                  <Column align="flex-end">
                    <Text style={[styles.breakdownValue, { color: theme.colors.text.primary }]}>
                      {formatCurrency(item.value * exchangeRateToUSD, country)}
                    </Text>
                    <Text style={[styles.breakdownPercent, { color: theme.colors.text.secondary }]}>
                      {item.percentage.toFixed(1)}%
                    </Text>
                  </Column>
                </Row>
                {index < sectorBreakdown.length - 1 && (
                  <View style={[styles.divider, { backgroundColor: theme.colors.border.default }]} />
                )}
              </View>
            ))}
          </Column>
        </Card>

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
  summaryLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 28,
    fontWeight: '700',
  },
  changeLabel: {
    fontSize: 14,
  },
  changeValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: '600',
  },
  holdingCard: {
    marginBottom: 12,
  },
  symbol: {
    fontSize: 16,
    fontWeight: '600',
  },
  flag: {
    fontSize: 18,
  },
  name: {
    fontSize: 13,
    marginTop: 2,
  },
  sectorChip: {
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
  },
  quantity: {
    fontSize: 12,
    marginTop: 2,
  },
  pl: {
    fontSize: 13,
    fontWeight: '600',
  },
  plPercent: {
    fontSize: 13,
    fontWeight: '600',
  },
  breakdownLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  breakdownValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  breakdownPercent: {
    fontSize: 12,
    marginTop: 2,
  },
  divider: {
    height: 1,
    marginTop: 12,
  },
});
