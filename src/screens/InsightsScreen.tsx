import React, { useEffect, useState } from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { AppBar, Card, Row, Column, Spacer, InsightCard, Text } from '../components';
import { RootStackParamList } from '../navigation/types';
import { mockApi } from '../api';
import { Insight } from '../api/types';
import { Ionicons } from '@expo/vector-icons';

type InsightsNavigationProp = StackNavigationProp<RootStackParamList>;

const getRiskLevelColor = (riskLevel: Insight['riskLevel'], theme: any): string => {
  switch (riskLevel) {
    case 'low':
      return theme.colors.success.main;
    case 'medium':
      return theme.colors.warning.main;
    case 'high':
      return theme.colors.error.main;
    default:
      return theme.colors.text.secondary;
  }
};

const formatTimeAgo = (timestamp: number): string => {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 3600) {
    return `${Math.floor(seconds / 60)}m ago`;
  }
  if (seconds < 86400) {
    return `${Math.floor(seconds / 3600)}h ago`;
  }
  return `${Math.floor(seconds / 86400)}d ago`;
};

export const InsightsScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation<InsightsNavigationProp>();
  const [portfolioInsights, setPortfolioInsights] = useState<Insight[]>([]);
  const [marketInsights, setMarketInsights] = useState<Insight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadInsights();
  }, []);

  const loadInsights = async () => {
    try {
      const [portfolioData, marketData] = await Promise.all([
        mockApi.getPortfolioInsights(),
        mockApi.getMarketInsights(),
      ]);
      setError(null);
      setPortfolioInsights(portfolioData);
      setMarketInsights(marketData);
    } catch (error) {
      console.error('Error loading insights:', error);
      setError('Unable to load insights right now. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: theme.colors.background.default }]}
        edges={['top']}
      >
        <AppBar title="Insights" />
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
          <Column gap={16}>
            <View style={[styles.skeletonCard, { backgroundColor: theme.colors.background.elevated }]} />
            <View style={[styles.skeletonCard, { backgroundColor: theme.colors.background.elevated }]} />
          </Column>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background.default }]}
      edges={['top']}
    >
      <AppBar title="Insights" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {error && (
          <View style={[styles.errorBanner, { backgroundColor: theme.colors.error.light + '20' }]}>
            <Text variant="bodySm" style={{ color: theme.colors.error.main }}>
              {error}
            </Text>
          </View>
        )}

        {/* Portfolio Insights Section */}
        <Text variant="h2">
          Portfolio Insights
        </Text>
        <Spacer size={8} />
        <Text variant="bodySm" style={{ color: theme.colors.text.secondary }}>
          Personalized insights about your holdings
        </Text>
        <Spacer size={16} />

        {portfolioInsights.length > 0 ? (
          portfolioInsights.map((insight) => (
            <TouchableOpacity
              key={insight.id}
              onPress={() => navigation.navigate('InsightDetail', { insightId: insight.id })}
              activeOpacity={0.7}
            >
              <InsightCard
                title={insight.title}
                subtitle={insight.summary}
                change={undefined}
                changePercent={undefined}
                style={styles.insightCard}
              />
            </TouchableOpacity>
          ))
        ) : (
          <Card variant="outlined" style={styles.emptyCard}>
            <Column gap={8}>
              <Text variant="bodyMd" emphasis="semibold">
                No portfolio insights yet
              </Text>
              <Text variant="bodySm" style={{ color: theme.colors.text.secondary }}>
                As you start investing across African markets, we’ll highlight patterns and risks tailored to your holdings.
              </Text>
            </Column>
          </Card>
        )}

        <Spacer size={32} />

        {/* Market Insights Section */}
        <Text variant="h2">
          Market Insights (Africa)
        </Text>
        <Spacer size={8} />
        <Text variant="bodySm" style={{ color: theme.colors.text.secondary }}>
          Regional market analysis and trends
        </Text>
        <Spacer size={16} />

        {marketInsights.map((insight) => (
          <Card key={insight.id} variant="elevated" style={styles.marketInsightCard}>
            <Column gap={12}>
              <Row justify="space-between" align="flex-start">
                <Column flex={1}>
                  <Text style={[styles.insightTitle, { color: theme.colors.text.primary }]}>
                    {insight.title}
                  </Text>
                </Column>
                <Row gap={8} align="center">
                  <View
                    style={[
                      styles.riskBadge,
                      { backgroundColor: getRiskLevelColor(insight.riskLevel, theme) + '20' },
                    ]}
                  >
                    <Text
                      style={[
                        styles.riskText,
                        { color: getRiskLevelColor(insight.riskLevel, theme) },
                      ]}
                    >
                      {insight.riskLevel.toUpperCase()}
                    </Text>
                  </View>
                </Row>
              </Row>
              <Text style={[styles.insightSummary, { color: theme.colors.text.secondary }]}>
                {insight.summary}
              </Text>
              <Row justify="space-between" align="center">
                <Row gap={8} align="center">
                  <Ionicons
                    name="time-outline"
                    size={14}
                    color={theme.colors.text.secondary}
                  />
                  <Text variant="caption" style={{ color: theme.colors.text.secondary }}>
                    {formatTimeAgo(insight.createdAt)}
                  </Text>
                </Row>
                <Text variant="caption" style={{ color: theme.colors.text.secondary }}>
                  {insight.timeHorizon.toUpperCase()} TERM
                </Text>
              </Row>
            </Column>
          </Card>
        ))}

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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: '600',
  },
  sectionSubtitle: {
    fontSize: 13,
    lineHeight: 18,
  },
  insightCard: {
    marginBottom: 12,
  },
  marketInsightCard: {
    marginBottom: 16,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
  },
  insightSummary: {
    fontSize: 14,
    lineHeight: 20,
  },
  riskBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  riskText: {
    fontSize: 10,
    fontWeight: '600',
  },
  timeText: {
    fontSize: 12,
  },
  horizonText: {
    fontSize: 11,
    fontWeight: '500',
  },
  errorBanner: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  emptyCard: {
    marginBottom: 16,
  },
  skeletonCard: {
    height: 120,
    borderRadius: 12,
  },
});
