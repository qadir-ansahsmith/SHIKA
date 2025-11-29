import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { useCountry } from '../context/CountryProvider';
import { AppBar, Card, Row, Column, Button, InputText } from '../components';
import { mockApi } from '../api';
import { Instrument } from '../api/types';
import { RootStackParamList } from '../navigation/types';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency } from '../utils/africaData';

type BuyFlowStep2RouteProp = RouteProp<RootStackParamList, 'BuyFlowStep2'>;
type BuyFlowStep2NavigationProp = StackNavigationProp<RootStackParamList>;

export const BuyFlowStep2Screen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { country } = useCountry();
  const route = useRoute<BuyFlowStep2RouteProp>();
  const navigation = useNavigation<BuyFlowStep2NavigationProp>();
  const { instrumentId, quantity: initialQuantity } = route.params;
  const [instrument, setInstrument] = useState<Instrument | null>(null);
  const [quantity, setQuantity] = useState<string>(initialQuantity.toFixed(4));
  const [loading, setLoading] = useState(true);
  const [selectedFundingMethod, setSelectedFundingMethod] = useState<string>('mobile-money');
  
  // Mock exchange rate
  const exchangeRateToUSD = 12.5;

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

  const handleContinue = () => {
    const qty = parseFloat(quantity);
    if (instrument && qty > 0) {
      navigation.navigate('BuyFlowReview', {
        instrumentId: instrument.id,
        quantity: qty,
        price: instrument.price,
        type: 'buy',
      });
    }
  };

  if (loading || !instrument) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: theme.colors.background.default }]}
        edges={['top']}
      >
        <AppBar
          title={t('buy.enterAmount')}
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

  const qty = parseFloat(quantity) || 0;
  const totalCost = qty * instrument.price;

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background.default }]}
      edges={['top']}
    >
      <AppBar
        title={t('buy.enterAmount')}
        leftAction={
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
          </TouchableOpacity>
        }
      />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Card variant="elevated">
          <Column gap={8}>
            <Text style={[styles.label, { color: theme.colors.text.secondary }]}>
              {instrument.symbol}
            </Text>
            <Text style={[styles.price, { color: theme.colors.text.primary }]}>
              ${instrument.price.toFixed(2)}
            </Text>
          </Column>
        </Card>

        <InputText
          label="Quantity"
          value={quantity}
          onChangeText={setQuantity}
          keyboardType="decimal-pad"
          containerStyle={styles.input}
        />

        {/* Funding Method Selection */}
        <Card variant="outlined" style={styles.fundingCard}>
          <Column gap={12}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text.secondary }]}>
              Funding Method
            </Text>
            
            {/* Mobile Money - Primary */}
            <TouchableOpacity
              onPress={() => setSelectedFundingMethod('mobile-money')}
              activeOpacity={0.7}
            >
              <Card
                variant={selectedFundingMethod === 'mobile-money' ? 'elevated' : 'outlined'}
                style={[
                  styles.fundingOption,
                  selectedFundingMethod === 'mobile-money' && {
                    borderColor: theme.colors.primary.main,
                    borderWidth: 2,
                  },
                ]}
              >
                <Row justify="space-between" align="center">
                  <Row gap={12} align="center">
                    <Text style={styles.fundingIcon}>📱</Text>
                    <Column>
                      <Text style={[styles.fundingName, { color: theme.colors.text.primary }]}>
                        {country.mobileMoneyProviders[0] || 'Mobile Money'}
                      </Text>
                      <Text style={[styles.fundingDesc, { color: theme.colors.text.secondary }]}>
                        Instant deposits • Available now
                      </Text>
                    </Column>
                  </Row>
                  {selectedFundingMethod === 'mobile-money' && (
                    <Ionicons name="checkmark-circle" size={24} color={theme.colors.primary.main} />
                  )}
                </Row>
              </Card>
            </TouchableOpacity>

            {/* Bank Transfer */}
            <TouchableOpacity
              onPress={() => setSelectedFundingMethod('bank')}
              activeOpacity={0.7}
            >
              <Card
                variant={selectedFundingMethod === 'bank' ? 'elevated' : 'outlined'}
                style={[
                  styles.fundingOption,
                  selectedFundingMethod === 'bank' && {
                    borderColor: theme.colors.primary.main,
                    borderWidth: 2,
                  },
                ]}
              >
                <Row justify="space-between" align="center">
                  <Row gap={12} align="center">
                    <Text style={styles.fundingIcon}>🏦</Text>
                    <Column>
                      <Text style={[styles.fundingName, { color: theme.colors.text.primary }]}>
                        Bank Transfer
                      </Text>
                      <Text style={[styles.fundingDesc, { color: theme.colors.text.secondary }]}>
                        1-2 business days
                      </Text>
                    </Column>
                  </Row>
                  {selectedFundingMethod === 'bank' && (
                    <Ionicons name="checkmark-circle" size={24} color={theme.colors.primary.main} />
                  )}
                </Row>
              </Card>
            </TouchableOpacity>
          </Column>
        </Card>

        <Card variant="outlined">
          <Column gap={12}>
            <Row justify="space-between" align="center">
              <Text style={[styles.summaryLabel, { color: theme.colors.text.secondary }]}>
                Quantity
              </Text>
              <Text style={[styles.summaryValue, { color: theme.colors.text.primary }]}>
                {qty.toFixed(4)}
              </Text>
            </Row>
            <Row justify="space-between" align="center">
              <Text style={[styles.summaryLabel, { color: theme.colors.text.secondary }]}>
                Price per unit
              </Text>
              <Text style={[styles.summaryValue, { color: theme.colors.text.primary }]}>
                ${instrument.price.toFixed(2)}
              </Text>
            </Row>
            <Row justify="space-between" align="center">
              <Text style={[styles.summaryLabel, { color: theme.colors.text.secondary }]}>
                Est. fee ({selectedFundingMethod === 'mobile-money' ? '1.5%' : '0.5%'})
              </Text>
              <Text style={[styles.summaryValue, { color: theme.colors.text.secondary }]}>
                {formatCurrency(
                  totalCost * (selectedFundingMethod === 'mobile-money' ? 0.015 : 0.005) * exchangeRateToUSD,
                  country
                )}
              </Text>
            </Row>
            <View style={[styles.divider, { backgroundColor: theme.colors.border.default }]} />
            <Row justify="space-between" align="center">
              <Text style={[styles.totalLabel, { color: theme.colors.text.primary }]}>
                Total Cost
              </Text>
              <Text style={[styles.totalValue, { color: theme.colors.text.primary }]}>
                {formatCurrency(totalCost * exchangeRateToUSD, country)}
              </Text>
            </Row>
          </Column>
        </Card>

        <View style={styles.buttonContainer}>
          <Button
            title={t('common.next')}
            onPress={handleContinue}
            variant="primary"
            size="large"
            fullWidth
            disabled={qty <= 0}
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
  label: {
    fontSize: 12,
    fontWeight: '500',
  },
  price: {
    fontSize: 24,
    fontWeight: '700',
  },
  input: {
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
    fontSize: 16,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '700',
  },
  buttonContainer: {
    marginTop: 24,
    marginBottom: 16,
  },
  fundingCard: {
    marginTop: 16,
  },
  fundingOption: {
    marginBottom: 8,
    padding: 12,
  },
  fundingIcon: {
    fontSize: 24,
  },
  fundingName: {
    fontSize: 14,
    fontWeight: '600',
  },
  fundingDesc: {
    fontSize: 12,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '500',
  },
});

