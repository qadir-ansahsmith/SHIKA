import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { useCountry } from '../context/CountryProvider';
import { AppBar, Card, Row, Column, Button } from '../components';
import { mockApi } from '../api';
import { Instrument } from '../api/types';
import { RootStackParamList } from '../navigation/types';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency } from '../utils/africaData';

type BuyFlowReviewRouteProp = RouteProp<RootStackParamList, 'BuyFlowReview'>;
type BuyFlowReviewNavigationProp = StackNavigationProp<RootStackParamList>;

export const BuyFlowReviewScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { country } = useCountry();
  const route = useRoute<BuyFlowReviewRouteProp>();
  const navigation = useNavigation<BuyFlowReviewNavigationProp>();
  const { instrumentId, quantity, price, type = 'buy' } = route.params;
  const [instrument, setInstrument] = useState<Instrument | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  // Mock exchange rate and funding method (in real app, this would come from previous screen state)
  const exchangeRateToUSD = 12.5;
  const fundingMethod = 'mobile-money';
  const feePercent = fundingMethod === 'mobile-money' ? 0.015 : 0.005;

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

  const handleConfirm = async () => {
    if (!instrument) return;

    setSubmitting(true);
    try {
      await mockApi.placeOrder({
        instrumentId: instrument.id,
        type: type,
        quantity,
        price,
      });

      // Navigate to OrderSuccess screen
      navigation.replace('OrderSuccess', {
        instrumentId: instrument.id,
        quantity,
        type: type,
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to place order. Please try again.');
      console.error('Error placing order:', error);
      setSubmitting(false);
    }
  };

  if (loading || !instrument) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: theme.colors.background.default }]}
        edges={['top']}
      >
        <AppBar
          title={t('buy.review')}
          leftAction={
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
            </TouchableOpacity>
          }
        />
        <View style={styles.loadingContainer}>
          <Text style={{ color: theme.colors.text.secondary }}>{t('common.loading')}</Text>
        </View>
      </SafeAreaView>
    );
  }

  const totalCost = quantity * price;

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background.default }]}
      edges={['top']}
    >
      <AppBar
        title={t('buy.review')}
        leftAction={
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
          </TouchableOpacity>
        }
      />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Card variant="elevated">
          <Column gap={16}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text.secondary }]}>
              Order Details
            </Text>
            <Row justify="space-between" align="center">
              <Column>
                <Text style={[styles.symbol, { color: theme.colors.text.primary }]}>
                  {instrument.symbol}
                </Text>
                <Text style={[styles.name, { color: theme.colors.text.secondary }]}>
                  {instrument.name}
                </Text>
              </Column>
            </Row>
          </Column>
        </Card>

        <Card variant="outlined" style={styles.summaryCard}>
          <Column gap={16}>
            <Row justify="space-between" align="center">
              <Text style={[styles.summaryLabel, { color: theme.colors.text.secondary }]}>
                Quantity
              </Text>
              <Text style={[styles.summaryValue, { color: theme.colors.text.primary }]}>
                {quantity.toFixed(4)}
              </Text>
            </Row>
            <Row justify="space-between" align="center">
              <Text style={[styles.summaryLabel, { color: theme.colors.text.secondary }]}>
                Price per unit
              </Text>
              <Text style={[styles.summaryValue, { color: theme.colors.text.primary }]}>
                ${price.toFixed(2)}
              </Text>
            </Row>
            <Row justify="space-between" align="center">
              <Text style={[styles.summaryLabel, { color: theme.colors.text.secondary }]}>
                Est. fee ({feePercent * 100}%)
              </Text>
              <Text style={[styles.summaryValue, { color: theme.colors.text.primary }]}>
                {formatCurrency(totalCost * feePercent * exchangeRateToUSD, country)}
              </Text>
            </Row>
            <View style={[styles.divider, { backgroundColor: theme.colors.border.default }]} />
            <Row justify="space-between" align="center">
              <Text style={[styles.totalLabel, { color: theme.colors.text.primary }]}>
                Total Cost
              </Text>
              <Text style={[styles.totalValue, { color: theme.colors.primary.main }]}>
                {formatCurrency(totalCost * (1 + feePercent) * exchangeRateToUSD, country)}
              </Text>
            </Row>
            
            {/* Funding Method Display */}
            <View style={[styles.divider, { backgroundColor: theme.colors.border.default, marginTop: 16 }]} />
            <Row justify="space-between" align="center" style={styles.fundingRow}>
              <Row gap={8} align="center">
                <Text style={styles.fundingIcon}>📱</Text>
                <Column>
                  <Text style={[styles.fundingLabel, { color: theme.colors.text.secondary }]}>
                    Payment Method
                  </Text>
                  <Text style={[styles.fundingValue, { color: theme.colors.text.primary }]}>
                    {country.mobileMoneyProviders[0] || 'Mobile Money'}
                  </Text>
                </Column>
              </Row>
            </Row>
          </Column>
        </Card>

        <View style={styles.buttonContainer}>
          <Button
            title={t('buy.confirm')}
            onPress={handleConfirm}
            variant="primary"
            size="large"
            fullWidth
            loading={submitting}
            disabled={submitting}
          />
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
  sectionTitle: {
    fontSize: 12,
    fontWeight: '500',
  },
  symbol: {
    fontSize: 20,
    fontWeight: '600',
  },
  name: {
    fontSize: 14,
  },
  summaryCard: {
    marginTop: 16,
  },
  summaryLabel: {
    fontSize: 14,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    marginVertical: 4,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 24,
    fontWeight: '700',
  },
  buttonContainer: {
    marginTop: 24,
    marginBottom: 16,
  },
  fundingRow: {
    marginTop: 8,
  },
  fundingIcon: {
    fontSize: 20,
  },
  fundingLabel: {
    fontSize: 12,
  },
  fundingValue: {
    fontSize: 14,
    fontWeight: '600',
  },
});

