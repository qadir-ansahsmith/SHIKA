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

type DepositNavigationProp = StackNavigationProp<RootStackParamList>;

export const DepositScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { country } = useCountry();
  const navigation = useNavigation<DepositNavigationProp>();
  const [amount, setAmount] = useState('');

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background.default }]}
      edges={['top']}
    >
      <AppBar
        title="Deposit"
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
              Funding Method
            </Text>
            <Row gap={12} align="center">
              <Text style={styles.icon}>📱</Text>
              <Column flex={1}>
                <Text style={[styles.methodName, { color: theme.colors.text.primary }]}>
                  {country.mobileMoneyProviders[0] || 'Mobile Money'}
                </Text>
                <Text style={[styles.methodDesc, { color: theme.colors.text.secondary }]}>
                  Instant deposits
                </Text>
              </Column>
            </Row>
          </Column>
        </Card>

        <InputText
          label="Amount"
          value={amount}
          onChangeText={setAmount}
          keyboardType="decimal-pad"
          placeholder={`Enter amount in ${country.currency}`}
          containerStyle={styles.input}
        />

        <Card variant="outlined">
          <Column gap={12}>
            <Text style={[styles.infoLabel, { color: theme.colors.text.secondary }]}>
              Deposit Information
            </Text>
            <Text style={[styles.infoText, { color: theme.colors.text.secondary }]}>
              Funds will be available immediately after successful payment confirmation via mobile money.
            </Text>
          </Column>
        </Card>

        <View style={styles.buttonContainer}>
          <Button
            title="Continue to Payment"
            onPress={() => {}}
            variant="primary"
            size="large"
            fullWidth
            disabled={!amount || parseFloat(amount) <= 0}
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

