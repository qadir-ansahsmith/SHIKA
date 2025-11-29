import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { AppBar, Card, Row, Column, Button, InputText } from '../components';
import { mockApi } from '../api';
import { Instrument } from '../api/types';
import { RootStackParamList } from '../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type SellFlowStep2RouteProp = RouteProp<RootStackParamList, 'SellFlowStep2'>;
type SellFlowStep2NavigationProp = StackNavigationProp<RootStackParamList>;

export const SellFlowStep2Screen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const route = useRoute<SellFlowStep2RouteProp>();
  const navigation = useNavigation<SellFlowStep2NavigationProp>();
  const { instrumentId, quantity: initialQuantity } = route.params;
  const [instrument, setInstrument] = useState<Instrument | null>(null);
  const [quantity, setQuantity] = useState<string>(initialQuantity.toFixed(4));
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

  const handleContinue = () => {
    const qty = parseFloat(quantity);
    if (instrument && qty > 0) {
      // For sell flow, we'll navigate to review (using BuyFlowReview for now)
      navigation.navigate('BuyFlowReview', {
        instrumentId: instrument.id,
        quantity: qty,
        price: instrument.price,
        type: 'sell',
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

  const qty = parseFloat(quantity) || 0;
  const totalValue = qty * instrument.price;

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
            <View style={[styles.divider, { backgroundColor: theme.colors.border.default }]} />
            <Row justify="space-between" align="center">
              <Text style={[styles.totalLabel, { color: theme.colors.text.primary }]}>
                Total Value
              </Text>
              <Text style={[styles.totalValue, { color: theme.colors.text.primary }]}>
                ${totalValue.toFixed(2)}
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
});

