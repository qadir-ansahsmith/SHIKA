import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { AppBar, Card, Row, Column, Spacer } from '../components';
import { RootStackParamList } from '../navigation/types';
import { THEMATIC_BASKETS } from '../utils/africaData';
import { Ionicons } from '@expo/vector-icons';

type BasketDetailRouteProp = RouteProp<RootStackParamList, 'BasketDetail'>;
type BasketDetailNavigationProp = StackNavigationProp<RootStackParamList>;

export const BasketDetailScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const route = useRoute<BasketDetailRouteProp>();
  const navigation = useNavigation<BasketDetailNavigationProp>();
  const { basketId } = route.params;

  const basket = THEMATIC_BASKETS.find((b) => b.id === basketId);
  const isPositive = basket ? basket.ytdPercent >= 0 : false;

  if (!basket) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: theme.colors.background.default }]}
        edges={['top']}
      >
        <AppBar
          title="Basket Details"
          leftAction={
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
            </TouchableOpacity>
          }
        />
        <View style={styles.errorContainer}>
          <Text style={{ color: theme.colors.text.secondary }}>Basket not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background.default }]}
      edges={['top']}
    >
      <AppBar
        title={basket.name}
        leftAction={
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
          </TouchableOpacity>
        }
      />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Card variant="elevated">
          <Column gap={16}>
            <Text style={[styles.title, { color: theme.colors.text.primary }]}>
              {basket.name}
            </Text>
            <Text style={[styles.subtitle, { color: theme.colors.text.secondary }]}>
              {basket.subtitle}
            </Text>
            <Row justify="space-between" align="center">
              <Text style={[styles.ytdLabel, { color: theme.colors.text.secondary }]}>
                YTD Performance
              </Text>
              <Text
                style={[
                  styles.ytdValue,
                  {
                    color: isPositive
                      ? theme.colors.market.positive
                      : theme.colors.market.negative,
                  },
                ]}
              >
                {isPositive ? '+' : ''}
                {basket.ytdPercent.toFixed(1)}%
              </Text>
            </Row>
          </Column>
        </Card>

        <Spacer size={16} />

        <Card variant="outlined">
          <Column gap={16}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
              About This Basket
            </Text>
            <Text style={[styles.bodyText, { color: theme.colors.text.secondary }]}>
              {basket.description}
            </Text>
          </Column>
        </Card>

        <Spacer size={16} />

        <Card variant="outlined">
          <Column gap={16}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
              Holdings
            </Text>
            <Text style={[styles.bodyText, { color: theme.colors.text.secondary }]}>
              This basket includes a diversified selection of stocks across African markets,
              carefully selected to represent the {basket.name.toLowerCase()} theme.
            </Text>
          </Column>
        </Card>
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 22,
  },
  ytdLabel: {
    fontSize: 14,
  },
  ytdValue: {
    fontSize: 20,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  bodyText: {
    fontSize: 15,
    lineHeight: 24,
  },
});

