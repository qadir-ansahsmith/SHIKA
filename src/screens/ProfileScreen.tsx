import React, { useEffect, useState } from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { useCountry } from '../context/CountryProvider';
import { AppBar, Card, Row, Column, Spacer, Chip, Text } from '../components';
import { RootStackParamList } from '../navigation/types';
import { mockApi } from '../api';
import { UserProfile } from '../api/types';
import { Ionicons } from '@expo/vector-icons';
import i18n from '../locale/i18n';
import { getCountryByCode, LANGUAGE_LOCALES } from '../utils/africaData';

type ProfileNavigationProp = StackNavigationProp<RootStackParamList>;

export const ProfileScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { country } = useCountry();
  const navigation = useNavigation<ProfileNavigationProp>();
  const currentLanguage = i18n.language;
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      const data = await mockApi.getUserProfile();
      setUserProfile(data);
    } catch (error) {
      console.error('Error loading user profile:', error);
    } finally {
      setLoading(false);
    }
  };


  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background.default }]}
      edges={['top']}
    >
      <AppBar title={t('navigation.profile')} />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {loading && (
          <View style={styles.loadingSection}>
            <View style={[styles.skeletonCard, { backgroundColor: theme.colors.background.elevated }]} />
          </View>
        )}

        {/* User Profile Section */}
        {userProfile && (
          <>
            <Card variant="elevated">
              <Column gap={16}>
                <Row gap={16} align="center">
                  <View
                    style={[
                      styles.avatarContainer,
                      { backgroundColor: theme.colors.primary.main + '20' },
                    ]}
                  >
                    <Text style={[styles.avatarText, { color: theme.colors.primary.main }]}>
                      {userProfile.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .toUpperCase()}
                    </Text>
                  </View>
                  <Column flex={1}>
                    <Text variant="h2">
                      {userProfile.name}
                    </Text>
                    <Text variant="bodySm" style={{ color: theme.colors.text.secondary }}>
                      {userProfile.email}
                    </Text>
                  </Column>
                </Row>

                <View style={[styles.divider, { backgroundColor: theme.colors.border.default }]} />

                <Row justify="space-between" align="center">
                  <Column>
                    <Text variant="labelMd" style={{ color: theme.colors.text.secondary }}>
                      Base Currency
                    </Text>
                    <Text variant="bodyMd" emphasis="semibold">
                      {userProfile.baseCurrency}
                    </Text>
                  </Column>
                  <Column align="flex-end">
                    <Text variant="labelMd" style={{ color: theme.colors.text.secondary }}>
                      KYC Status
                    </Text>
                    <Chip
                      label={userProfile.kycStatus.toUpperCase()}
                      variant={
                        userProfile.kycStatus === 'verified'
                          ? 'success'
                          : userProfile.kycStatus === 'pending'
                          ? 'warning'
                          : 'error'
                      }
                      style={styles.kycChip}
                    />
                  </Column>
                </Row>
              </Column>
            </Card>

            <Spacer size={16} />
          </>
        )}

        {/* Region & Language Section */}
        <TouchableOpacity
          onPress={() => navigation.navigate('RegionLanguageSettings')}
          activeOpacity={0.7}
        >
          <Card variant="elevated">
            <Row justify="space-between" align="center">
              <Column>
                <Text variant="bodyLg" emphasis="semibold">
                  Region & Language
                </Text>
                <Text variant="bodySm" style={{ color: theme.colors.text.secondary }}>
                  {country.name} • {LANGUAGE_LOCALES[currentLanguage] || currentLanguage.toUpperCase()}
                </Text>
              </Column>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.text.secondary} />
            </Row>
          </Card>
        </TouchableOpacity>

        <Spacer size={16} />

        {/* Linked Funding Methods */}
        <TouchableOpacity
          onPress={() => navigation.navigate('FundingMethods')}
          activeOpacity={0.7}
        >
          <Card variant="elevated">
            <Row justify="space-between" align="center">
              <Column>
                <Text variant="bodyLg" emphasis="semibold">
                  Linked Funding Methods
                </Text>
                <Text variant="bodySm" style={{ color: theme.colors.text.secondary }}>
                  {country.mobileMoneyProviders.length} method{country.mobileMoneyProviders.length !== 1 ? 's' : ''} linked
                </Text>
              </Column>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.text.secondary} />
            </Row>
          </Card>
        </TouchableOpacity>

        <Spacer size={16} />

        {/* Quick Funding Preview */}
        <Card variant="outlined">
          <Column gap={12}>
            <Text variant="bodyLg" emphasis="semibold">
              Active Funding Methods
            </Text>
            {country.mobileMoneyProviders.slice(0, 2).map((provider, index) => (
              <Row key={index} justify="space-between" align="center">
                <Row gap={12} align="center">
                  <Text style={styles.fundingIcon}>📱</Text>
                  <Text variant="bodyMd" emphasis="medium">
                    {provider}
                  </Text>
                </Row>
                <Ionicons name="checkmark-circle" size={20} color={theme.colors.success.main} />
              </Row>
            ))}
          </Column>
        </Card>

        <Spacer size={16} />

        {/* Regulatory & Safety */}
        <Card variant="outlined">
          <Column gap={12}>
            <Row gap={8} align="center">
              <Ionicons name="shield-checkmark" size={20} color={theme.colors.primary.main} />
              <Text variant="bodyLg" emphasis="semibold">
                Regulatory & Safety
              </Text>
            </Row>
            <Text variant="bodySm" style={{ color: theme.colors.text.secondary }}>
              Your investments are held with{' '}
              <Text style={[styles.regulatoryBold, { color: theme.colors.text.primary }]}>
                Shika Securities Limited
              </Text>
              , a licensed securities dealer registered with the{' '}
              <Text style={[styles.regulatoryBold, { color: theme.colors.text.primary }]}>
                Securities and Exchange Commission (SEC) of {country.name}
              </Text>
              . Your assets are protected and segregated in accordance with local regulations.
            </Text>
            <Text
              variant="bodySm"
              style={{ color: theme.colors.text.secondary, marginTop: 8 }}
            >
              All transactions are processed through secure channels and comply with{' '}
              <Text style={[styles.regulatoryBold, { color: theme.colors.text.primary }]}>
                anti-money laundering (AML)
              </Text>{' '}
              and{' '}
              <Text style={[styles.regulatoryBold, { color: theme.colors.text.primary }]}>
                know your customer (KYC)
              </Text>{' '}
              requirements.
            </Text>
          </Column>
        </Card>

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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  sectionSubtitle: {
    fontSize: 13,
    marginTop: 4,
  },
  regulatoryText: {
    fontSize: 13,
    lineHeight: 20,
  },
  regulatoryBold: {
    fontWeight: '600',
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
  },
  userEmail: {
    fontSize: 13,
    marginTop: 2,
  },
  label: {
    fontSize: 12,
    marginBottom: 4,
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
  },
  kycChip: {
    alignSelf: 'flex-end',
  },
  divider: {
    height: 1,
    marginVertical: 4,
  },
  fundingIcon: {
    fontSize: 20,
  },
  fundingName: {
    fontSize: 14,
    fontWeight: '500',
  },
  loadingSection: {
    marginBottom: 16,
  },
  skeletonCard: {
    height: 140,
    borderRadius: 12,
  },
});
