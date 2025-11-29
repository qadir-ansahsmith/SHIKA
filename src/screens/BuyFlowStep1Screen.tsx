import React, { useEffect, useState } from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { AppBar, Card, Row, Column, Button, Text } from '../components';
import { mockApi } from '../api';
import { Instrument } from '../api/types';
import { RootStackParamList } from '../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type BuyFlowStep1RouteProp = RouteProp<RootStackParamList, 'BuyFlowStep1'>;
type BuyFlowStep1NavigationProp = StackNavigationProp<RootStackParamList>;

export const BuyFlowStep1Screen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const route = useRoute<BuyFlowStep1RouteProp>();
  const navigation = useNavigation<BuyFlowStep1NavigationProp>();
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
      navigation.navigate('BuyFlowStep2', {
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
          title={t('buy.title')}
          leftAction={
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
            </TouchableOpacity>
          }
        />
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
          <View style={[styles.skeletonCard, { backgroundColor: theme.colors.background.elevated }]} />
          <View style={[styles.skeletonCard, { backgroundColor: theme.colors.background.elevated }]} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  const quickAmounts = [10, 50, 100, 500, 1000];

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background.default }]}
      edges={['top']}
    >
      <AppBar
        title={t('buy.selectInstrument')}
        leftAction={
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
          </TouchableOpacity>
        }
      />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text variant="labelMd" style={{ color: theme.colors.text.secondary, marginBottom: 12 }}>
          Step 1 of 2 · Choose how much to invest
        </Text>
        <Card variant="elevated">
          <Column gap={16}>
            <Text variant="labelMd" style={{ color: theme.colors.text.secondary }}>
              {t('buy.selectInstrument')}
            </Text>
            <Row justify="space-between" align="center">
              <Column>
                <Text variant="h2">
                  {instrument.symbol}
                </Text>
                <Text variant="bodyMd" style={{ color: theme.colors.text.secondary }}>
                  {instrument.name}
                </Text>
              </Column>
              <Text variant="displayS">
                ${instrument.price.toFixed(2)}
              </Text>
            </Row>
          </Column>
        </Card>

        <Card variant="elevated" style={styles.amountCard}>
          <Text
            variant="labelMd"
            style={{ color: theme.colors.text.secondary, marginBottom: 16 }}
          >
            Quick Amounts
          </Text>
          <Row wrap gap={12}>
            {quickAmounts.map((amount) => (
              <Button
                key={amount}
                title={`$${amount}`}
                onPress={() => {
                  const quantity = amount / instrument.price;
                  handleContinue(quantity);
                }}
                variant="outline"
                size="medium"
                style={styles.amountButton}
              />
            ))}
          </Row>
        </Card>

        <Text
          variant="bodySm"
          style={{ color: theme.colors.text.secondary, textAlign: 'center' }}
        >
          {t('buy.enterAmount')}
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
  skeletonCard: {
    height: 120,
    borderRadius: 12,
    marginBottom: 16,
  },
});

