import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { AppBar, Card, Row, Column, Spacer, Text } from '../components';
import { RootStackParamList } from '../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type LessonDetailRouteProp = RouteProp<RootStackParamList, 'LessonDetail'>;
type LessonDetailNavigationProp = StackNavigationProp<RootStackParamList>;

const lessons: { [key: string]: { title: string; icon: string; content: string[] } } = {
  '1': {
    title: 'Start here: Investing in your local market',
    icon: '📚',
    content: [
      'Investing in African stock exchanges provides you with opportunities to participate in the growth of local economies.',
      'Each African market has its own unique characteristics:',
      '• Ghana Stock Exchange (GSE): Known for financial services and mining stocks',
      '• Nigeria Stock Exchange (NSE): Large market with diverse sectors including banking and telecoms',
      '• Nairobi Securities Exchange: Strong focus on banking, telecommunications, and agriculture',
      '• Johannesburg Stock Exchange (JSE): The largest exchange in Africa with global reach',
      '• Egyptian Exchange (EGX): Diversified market with strong banking and real estate sectors',
      '',
      'Getting started is simple: choose your country, research companies, and start with small investments to build experience.',
    ],
  },
  '2': {
    title: 'What is a stock exchange in Africa?',
    icon: '🏛️',
    content: [
      'A stock exchange is a marketplace where shares of publicly traded companies are bought and sold.',
      '',
      'African stock exchanges serve as platforms for:',
      '• Companies to raise capital for growth',
      '• Investors to buy and sell shares',
      '• Price discovery based on supply and demand',
      '• Providing liquidity to the market',
      '',
      'Key African exchanges include:',
      '• GSE (Ghana): Established 1990, over 40 listed companies',
      '• NSE (Nigeria): Founded 1960, one of Africa\'s largest markets',
      '• JSE (South Africa): Dating back to 1887, internationally recognized',
      '',
      'Understanding how exchanges work helps you make informed investment decisions.',
    ],
  },
  '3': {
    title: 'Mobile money vs brokerage account',
    icon: '💳',
    content: [
      'Mobile money has revolutionized financial services in Africa, making investing more accessible.',
      '',
      'Mobile Money Benefits:',
      '• Instant deposits and withdrawals',
      '• No need for traditional bank accounts',
      '• Widely accepted across Africa',
      '• Lower barriers to entry',
      '',
      'Brokerage Account Benefits:',
      '• Professional investment services',
      '• Access to research and analysis',
      '• Portfolio management tools',
      '• Regulatory protection',
      '',
      'At Shika, we integrate mobile money with brokerage services, giving you the best of both worlds: the convenience of mobile money with the security and tools of a professional platform.',
    ],
  },
  '4': {
    title: 'Risk and FX for African investors',
    icon: '⚠️',
    content: [
      'Investing in African markets involves understanding currency and market risks.',
      '',
      'Currency Risk:',
      '• Exchange rates fluctuate daily',
      '• Your investments may be in different currencies',
      '• Consider hedging strategies',
      '• Diversify across markets',
      '',
      'Market Risk:',
      '• Prices can go up or down',
      '• Economic and political factors matter',
      '• Past performance doesn\'t guarantee future results',
      '',
      'Risk Management Tips:',
      '• Never invest more than you can afford to lose',
      '• Diversify across countries and sectors',
      '• Stay informed about market conditions',
      '• Consider long-term investment horizons',
      '',
      'Remember: All investments carry risk. Education and diversification are key to managing risk effectively.',
    ],
  },
};

export const LessonDetailScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const route = useRoute<LessonDetailRouteProp>();
  const navigation = useNavigation<LessonDetailNavigationProp>();
  const { lessonId } = route.params;

  const lesson = lessons[lessonId] || lessons['1'];

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background.default }]}
      edges={['top']}
    >
      <AppBar
        title="Lesson"
        leftAction={
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
          </TouchableOpacity>
        }
      />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Card variant="elevated">
          <Row gap={12} align="center">
            <Text style={styles.icon}>{lesson.icon}</Text>
            <Column flex={1}>
              <Text variant="h2">
                {lesson.title}
              </Text>
            </Column>
          </Row>
        </Card>

        <Spacer size={16} />

        <Card variant="outlined">
          <Column gap={16}>
            {lesson.content.map((paragraph, index) => (
              <Text
                key={index}
                variant="bodyMd"
                style={
                  paragraph.startsWith('•')
                    ? [styles.bulletText, { color: theme.colors.text.secondary }]
                    : [styles.bodyText, { color: theme.colors.text.secondary }]
                }
              >
                {paragraph}
              </Text>
            ))}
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
    lineHeight: 28,
  },
  bodyText: {
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 12,
  },
  bulletText: {
    fontSize: 15,
    lineHeight: 24,
    marginLeft: 8,
    marginBottom: 8,
  },
});

