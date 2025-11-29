import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { AppBar, Card, Row, Column, Button } from '../components';
import { RootStackParamList } from '../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type OrderSuccessRouteProp = RouteProp<RootStackParamList, 'OrderSuccess'>;
type OrderSuccessNavigationProp = StackNavigationProp<RootStackParamList>;

export const OrderSuccessScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const route = useRoute<OrderSuccessRouteProp>();
  const navigation = useNavigation<OrderSuccessNavigationProp>();
  const { instrumentId, quantity, type } = route.params;

  const handleDone = () => {
    // Navigate back to InstrumentDetail
    navigation.navigate('InstrumentDetail', { instrumentId });
  };

  const handleGoHome = () => {
    navigation.navigate('Main', { screen: 'Home' });
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background.default }]}
      edges={['top']}
    >
      <AppBar
        title="Order Success"
        leftAction={
          <TouchableOpacity onPress={handleDone}>
            <Ionicons name="close" size={24} color={theme.colors.text.primary} />
          </TouchableOpacity>
        }
      />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Card variant="elevated" style={styles.successCard}>
          <Column gap={16} align="center">
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: theme.colors.success.main + '20' },
              ]}
            >
              <Ionicons
                name="checkmark-circle"
                size={64}
                color={theme.colors.success.main}
              />
            </View>
            <Text style={[styles.successTitle, { color: theme.colors.text.primary }]}>
              Order {type === 'buy' ? 'Placed' : 'Executed'} Successfully!
            </Text>
            <Text style={[styles.successMessage, { color: theme.colors.text.secondary }]}>
              Your {type === 'buy' ? 'purchase' : 'sale'} of {quantity.toFixed(4)} shares has been
              confirmed.
            </Text>
          </Column>
        </Card>

        <View style={styles.buttonContainer}>
          <Button
            title="View Order Details"
            onPress={handleDone}
            variant="primary"
            size="large"
            fullWidth
          />
          <Button
            title="Go to Home"
            onPress={handleGoHome}
            variant="outline"
            size="large"
            fullWidth
            style={styles.secondaryButton}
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
    flexGrow: 1,
    justifyContent: 'center',
  },
  successCard: {
    padding: 32,
    alignItems: 'center',
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  successMessage: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonContainer: {
    marginTop: 32,
    gap: 12,
  },
  secondaryButton: {
    marginTop: 8,
  },
});

