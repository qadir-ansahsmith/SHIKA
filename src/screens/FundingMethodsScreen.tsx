import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { useCountry } from '../context/CountryProvider';
import { AppBar, Card, Row, Column, Spacer, Button, Text } from '../components';
import { RootStackParamList } from '../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type FundingMethodsNavigationProp = StackNavigationProp<RootStackParamList>;

export const FundingMethodsScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { country } = useCountry();
  const navigation = useNavigation<FundingMethodsNavigationProp>();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background.default }]}
      edges={['top']}
    >
      <AppBar
        title="Funding Methods"
        leftAction={
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
          </TouchableOpacity>
        }
      />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text
          variant="bodySm"
          style={{ color: theme.colors.text.secondary, marginBottom: 16 }}
        >
          Manage the mobile money and card accounts you use to move funds in and out of Shika.
        </Text>
        {country.mobileMoneyProviders.map((provider, index) => (
          <Card key={index} variant="elevated" style={styles.providerCard}>
            <Row justify="space-between" align="center">
              <Row gap={16} align="center">
                <Text style={styles.icon}>📱</Text>
                <Column>
                  <Text variant="bodyMd" emphasis="semibold">
                    {provider}
                  </Text>
                  <Text variant="bodySm" style={{ color: theme.colors.text.secondary }}>
                    {country.name} • Connected
                  </Text>
                </Column>
              </Row>
              <Ionicons name="checkmark-circle" size={28} color={theme.colors.success.main} />
            </Row>
          </Card>
        ))}

        <Spacer size={24} />

        <Button
          title="Add New Funding Method"
          onPress={() => {}}
          variant="outline"
          size="large"
          fullWidth
        />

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
  providerCard: {
    marginBottom: 12,
  },
  icon: {
    fontSize: 32,
  },
  providerName: {
    fontSize: 16,
    fontWeight: '600',
  },
  providerStatus: {
    fontSize: 13,
    marginTop: 4,
  },
});

