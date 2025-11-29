import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { AppBar, Card, Row, Column, Button } from '../components';
import { mockApi } from '../api';
import { Instrument } from '../api/types';
import { RootStackParamList } from '../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type SellFlowStep1RouteProp = RouteProp<RootStackParamList, 'SellFlowStep1'>;
type SellFlowStep1NavigationProp = StackNavigationProp<RootStackParamList>;

export const SellFlowStep1Screen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const route = useRoute<SellFlowStep1RouteProp>();
  const navigation = useNavigation<SellFlowStep1NavigationProp>();
  const { instrumentId } = route.params;
  const [instrument, setInstrument] = useState<Instrument | null>(null);
  const [loading, setLoading] = useState(true);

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

  const handleContinue = (quantity: number) => {
    if (instrument) {
      navigation.navigate('SellFlowStep2', {
        instrumentId: instrument.id,
        quantity,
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
          title="Sell"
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

  // Mock available quantity (in real app, this would come from portfolio)
  const availableQuantity = 100;
  const quickAmounts = [10, 25, 50, 75, 100].filter((qty) => qty <= availableQuantity);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background.default }]}
      edges={['top']}
    >
      <AppBar
        title="Sell"
        leftAction={
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
          </TouchableOpacity>
        }
      />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Card variant="elevated">
          <Column gap={16}>
            <Text style={[styles.label, { color: theme.colors.text.secondary }]}>
              Select Quantity to Sell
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
              <Text style={[styles.price, { color: theme.colors.text.primary }]}>
                ${instrument.price.toFixed(2)}
              </Text>
            </Row>
            <Text style={[styles.available, { color: theme.colors.text.secondary }]}>
              Available: {availableQuantity.toFixed(4)} shares
            </Text>
          </Column>
        </Card>

        <Card variant="elevated" style={styles.amountCard}>
          <Text style={[styles.label, { color: theme.colors.text.secondary, marginBottom: 16 }]}>
            Quick Amounts
          </Text>
          <Row wrap gap={12}>
            {quickAmounts.map((amount) => (
              <Button
                key={amount}
                title={`${amount} shares`}
                onPress={() => handleContinue(amount)}
                variant="outline"
                size="medium"
                style={styles.amountButton}
              />
            ))}
          </Row>
        </Card>

        <Text style={[styles.info, { color: theme.colors.text.secondary }]}>
          Enter the quantity you want to sell
        </Text>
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
    fontSize: 14,
    fontWeight: '500',
  },
  symbol: {
    fontSize: 20,
    fontWeight: '600',
  },
  name: {
    fontSize: 14,
  },
  price: {
    fontSize: 20,
    fontWeight: '600',
  },
  available: {
    fontSize: 12,
  },
  amountCard: {
    marginTop: 16,
  },
  amountButton: {
    flex: 1,
    minWidth: 100,
  },
  info: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 16,
  },
});

