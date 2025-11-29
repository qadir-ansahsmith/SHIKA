import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { AppBar, Card, Row, Column, Spacer } from '../components';
import { RootStackParamList } from '../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type InsightDetailRouteProp = RouteProp<RootStackParamList, 'InsightDetail'>;
type InsightDetailNavigationProp = StackNavigationProp<RootStackParamList>;

export const InsightDetailScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const route = useRoute<InsightDetailRouteProp>();
  const navigation = useNavigation<InsightDetailNavigationProp>();
  const { insightId } = route.params;

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background.default }]}
      edges={['top']}
    >
      <AppBar
        title="AI Insight"
        leftAction={
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
          </TouchableOpacity>
        }
      />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Card variant="elevated">
          <Column gap={16}>
            <Row gap={12} align="center">
              <Text style={styles.icon}>🤖</Text>
              <Column flex={1}>
                <Text style={[styles.title, { color: theme.colors.text.primary }]}>
                  Market Analysis & Recommendations
                </Text>
                <Text style={[styles.subtitle, { color: theme.colors.text.secondary }]}>
                  AI-powered insights for your portfolio
                </Text>
              </Column>
            </Row>
          </Column>
        </Card>

        <Spacer size={16} />

        <Card variant="outlined">
          <Column gap={16}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
              Key Insights
            </Text>
            <Text style={[styles.bodyText, { color: theme.colors.text.secondary }]}>
              Based on current market conditions and your portfolio, we recommend focusing on
              African markets showing strong growth potential, particularly in the financial services
              and telecommunications sectors.
            </Text>
            <Text style={[styles.bodyText, { color: theme.colors.text.secondary }]}>
              Your current exposure is well-diversified across Ghana, Nigeria, and Kenya. Consider
              rebalancing to take advantage of emerging opportunities in South Africa and Egypt.
            </Text>
          </Column>
        </Card>

        <Spacer size={16} />

        <Card variant="outlined">
          <Column gap={16}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text.primary }]}>
              Recommendations
            </Text>
            <Text style={[styles.bodyText, { color: theme.colors.text.secondary }]}>
              • Increase allocation to African Banks thematic basket
            </Text>
            <Text style={[styles.bodyText, { color: theme.colors.text.secondary }]}>
              • Consider adding positions in mobile money providers
            </Text>
            <Text style={[styles.bodyText, { color: theme.colors.text.secondary }]}>
              • Monitor currency exposure and consider hedging strategies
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
  icon: {
    fontSize: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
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

