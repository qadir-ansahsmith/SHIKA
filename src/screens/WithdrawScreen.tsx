import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { useCountry } from '../context/CountryProvider';
import { AppBar, Card, Row, Column, Button, InputText } from '../components';
import { RootStackParamList } from '../navigation/types';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency } from '../utils/africaData';

type WithdrawNavigationProp = StackNavigationProp<RootStackParamList>;

export const WithdrawScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { country } = useCountry();
  const navigation = useNavigation<WithdrawNavigationProp>();
  const [amount, setAmount] = useState('');
  const mockBalance = 5000;

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background.default }]}
      edges={['top']}
    >
      <AppBar
        title="Withdraw"
        leftAction={
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
          </TouchableOpacity>
        }
      />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Card variant="elevated">
          <Column gap={8}>
            <Text style={[styles.balanceLabel, { color: theme.colors.text.secondary }]}>
              Available Balance
            </Text>
            <Text style={[styles.balanceAmount, { color: theme.colors.text.primary }]}>
              {formatCurrency(mockBalance, country)}
            </Text>
          </Column>
        </Card>

        <Card variant="outlined" style={styles.methodCard}>
          <Column gap={16}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text.secondary }]}>
              Withdrawal Method
            </Text>
            <Row gap={12} align="center">
              <Text style={styles.icon}>📱</Text>
              <Column flex={1}>
                <Text style={[styles.methodName, { color: theme.colors.text.primary }]}>
                  {country.mobileMoneyProviders[0] || 'Mobile Money'}
                </Text>
                <Text style={[styles.methodDesc, { color: theme.colors.text.secondary }]}>
                  Instant withdrawals (1-2 hours)
                </Text>
              </Column>
            </Row>
          </Column>
        </Card>

        <InputText
          label="Withdrawal Amount"
          value={amount}
          onChangeText={setAmount}
          keyboardType="decimal-pad"
          placeholder={`Enter amount in ${country.currency}`}
          containerStyle={styles.input}
        />

        <Card variant="outlined">
          <Column gap={12}>
            <Text style={[styles.infoLabel, { color: theme.colors.text.secondary }]}>
              Withdrawal Information
            </Text>
            <Text style={[styles.infoText, { color: theme.colors.text.secondary }]}>
              Funds will be transferred to your linked mobile money account within 1-2 business hours.
            </Text>
          </Column>
        </Card>

        <View style={styles.buttonContainer}>
          <Button
            title="Request Withdrawal"
            onPress={() => {}}
            variant="primary"
            size="large"
            fullWidth
            disabled={!amount || parseFloat(amount) <= 0 || parseFloat(amount) > mockBalance}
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
  balanceLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  balanceAmount: {
    fontSize: 28,
    fontWeight: '700',
  },
  methodCard: {
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '500',
  },
  icon: {
    fontSize: 32,
  },
  methodName: {
    fontSize: 16,
    fontWeight: '600',
  },
  methodDesc: {
    fontSize: 12,
  },
  input: {
    marginTop: 16,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  infoText: {
    fontSize: 13,
    lineHeight: 20,
  },
  buttonContainer: {
    marginTop: 24,
    marginBottom: 16,
  },
});

