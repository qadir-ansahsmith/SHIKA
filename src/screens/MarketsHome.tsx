import React, { useEffect, useState } from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { useCountry } from '../context/CountryProvider';
import { AppBar, InputText, Card, Row, Column, Chip, Spacer, Text } from '../components';
import { RootStackParamList } from '../navigation/types';
import {
  AFRICAN_COUNTRIES,
  getAfricanStocks,
  formatCurrency,
  THEMATIC_BASKETS,
  AfricanStock,
  AfricanCountry,
} from '../utils/africaData';

type MarketsNavigationProp = StackNavigationProp<RootStackParamList>;

export const MarketsHome: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { country, setCountry } = useCountry();
  const navigation = useNavigation<MarketsNavigationProp>();
  const [selectedCountry, setSelectedCountry] = useState<AfricanCountry>(country);
  const [stocks, setStocks] = useState<AfricanStock[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadStocks();
  }, [selectedCountry]);

  useEffect(() => {
    filterStocks();
  }, [searchQuery, selectedCountry]);

  const loadStocks = () => {
    const countryStocks = getAfricanStocks(selectedCountry.code);
    setStocks(countryStocks);
  };

  const filterStocks = () => {
    if (!searchQuery.trim()) {
      loadStocks();
      return;
    }
    const filtered = stocks.filter(
      (stock) =>
        stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stock.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setStocks(filtered);
  };

  const handleCountrySelect = (selected: AfricanCountry) => {
    setSelectedCountry(selected);
    setCountry(selected);
  };

  const handleStockPress = (stock: AfricanStock) => {
    // For now, navigate to instrument detail with stock id
    // In real app, this would map to the correct instrument
    navigation.navigate('InstrumentDetail', { instrumentId: stock.id });
  };

  const renderStock = ({ item }: { item: AfricanStock }) => {
    const isPositive = item.change >= 0;
    const countryInfo = AFRICAN_COUNTRIES.find((c) => c.code === item.countryCode);
    return (
      <TouchableOpacity
        onPress={() => handleStockPress(item)}
        activeOpacity={0.7}
      >
        <Card variant="outlined" style={styles.instrumentCard}>
          <Row justify="space-between" align="center">
            <Column>
              <Row gap={8} align="center">
                <Text style={[styles.symbol, { color: theme.colors.text.primary }]}>
                  {item.symbol}
                </Text>
                {countryInfo && <Text style={styles.flag}>{countryInfo.flag}</Text>}
              </Row>
              <Text style={[styles.name, { color: theme.colors.text.secondary }]}>
                {item.name}
              </Text>
            </Column>
            <Column align="flex-end">
              <Text style={[styles.price, { color: theme.colors.text.primary }]}>
                {formatCurrency(item.price, countryInfo || selectedCountry)}
              </Text>
              <Row gap={8} align="center">
                <Text
                  style={[
                    styles.change,
                    {
                      color: isPositive
                        ? theme.colors.market.positive
                        : theme.colors.market.negative,
                    },
                  ]}
                >
                  {isPositive ? '+' : ''}
                  {formatCurrency(item.change, countryInfo || selectedCountry)}
                </Text>
                <Text
                  style={[
                    styles.changePercent,
                    {
                      color: isPositive
                        ? theme.colors.market.positive
                        : theme.colors.market.negative,
                    },
                  ]}
                >
                  ({isPositive ? '+' : ''}
                  {item.changePercent.toFixed(2)}%)
                </Text>
              </Row>
            </Column>
          </Row>
        </Card>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background.default }]}
      edges={['top']}
    >
      <AppBar title={t('markets.title')} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <InputText
          placeholder="Search African stocks..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          containerStyle={styles.searchInput}
        />

        {/* Country Switcher */}
        <Text variant="h2">
          Select Market
        </Text>
        <Spacer size={8} />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.countryContainer}
        >
          {AFRICAN_COUNTRIES.map((countryOption) => (
            <Chip
              key={countryOption.code}
              label={`${countryOption.flag} ${countryOption.name}`}
              selected={selectedCountry.code === countryOption.code}
              onPress={() => handleCountrySelect(countryOption)}
              style={styles.countryChip}
            />
          ))}
        </ScrollView>

        <Spacer size={16} />

        {/* Index Name */}
        <Card variant="outlined">
          <Row justify="space-between" align="center">
            <Column>
              <Text variant="bodyMd" style={{ color: theme.colors.text.secondary }}>
                {selectedCountry.indexName}
              </Text>
              <Text variant="caption" style={{ color: theme.colors.text.secondary }}>
                {selectedCountry.exchangeName}
              </Text>
            </Column>
            <Text style={styles.flag}>{selectedCountry.flag}</Text>
          </Row>
        </Card>

        <Spacer size={16} />

        {/* Top Local Stocks */}
        <Text variant="h2">
          Top Stocks
        </Text>
        <Spacer size={8} />

        {stocks.length > 0 ? (
          stocks.slice(0, 5).map((stock) => (
            <View key={stock.id}>{renderStock({ item: stock })}</View>
          ))
        ) : (
          <Card variant="outlined">
            <Text
              variant="bodyMd"
              style={{ color: theme.colors.text.secondary, textAlign: 'center' }}
            >
              {searchQuery.trim()
                ? 'No securities match this search. Try another name or symbol.'
                : 'No instruments available for this market right now.'}
            </Text>
          </Card>
        )}

        <Spacer size={24} />

        {/* Thematic Baskets */}
        <Text variant="h2">
          Thematic Baskets
        </Text>
        <Spacer size={8} />

        {THEMATIC_BASKETS.map((basket) => {
          const isPositive = basket.ytdPercent >= 0;
          return (
            <TouchableOpacity
              key={basket.id}
              onPress={() => navigation.navigate('BasketDetail', { basketId: basket.id })}
              activeOpacity={0.7}
            >
              <Card variant="elevated" style={styles.basketCard}>
                <Row justify="space-between" align="flex-start">
                  <Column flex={1}>
                    <Text variant="bodyLg" emphasis="semibold">
                      {basket.name}
                    </Text>
                    <Spacer size={4} />
                    <Text variant="caption" style={{ color: theme.colors.text.secondary }}>
                      {basket.subtitle}
                    </Text>
                  </Column>
                  <Column align="flex-end">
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
                      {basket.ytdPercent.toFixed(1)}% YTD
                    </Text>
                  </Column>
                </Row>
              </Card>
            </TouchableOpacity>
          );
        })}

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
  searchInput: {
    marginBottom: 16,
  },
  countryContainer: {
    paddingVertical: 8,
    gap: 8,
  },
  countryChip: {
    marginRight: 8,
  },
  flag: {
    fontSize: 20,
  },
  indexLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  exchangeName: {
    fontSize: 12,
    marginTop: 2,
  },
  instrumentCard: {
    marginBottom: 12,
  },
  symbol: {
    fontSize: 16,
    fontWeight: '600',
  },
  name: {
    fontSize: 12,
    marginTop: 2,
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
  },
  change: {
    fontSize: 12,
    fontWeight: '600',
  },
  changePercent: {
    fontSize: 12,
    fontWeight: '600',
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    padding: 16,
  },
  basketCard: {
    marginBottom: 12,
  },
  basketName: {
    fontSize: 16,
    fontWeight: '600',
  },
  basketSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  basketYtd: {
    fontSize: 14,
    fontWeight: '600',
  },
});

