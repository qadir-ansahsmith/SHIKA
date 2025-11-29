import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../theme';
import { useTranslation } from '../locale';
import { useCountry } from '../context/CountryProvider';
import { AppBar, Card, Row, Column, Spacer, Text } from '../components';
import { RootStackParamList } from '../navigation/types';
import { Ionicons } from '@expo/vector-icons';
import { AFRICAN_COUNTRIES, LANGUAGE_LOCALES, AfricanCountry } from '../utils/africaData';
import i18n from '../locale/i18n';

type RegionLanguageSettingsNavigationProp = StackNavigationProp<RootStackParamList>;

export const RegionLanguageSettingsScreen: React.FC = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { country, setCountry } = useCountry();
  const navigation = useNavigation<RegionLanguageSettingsNavigationProp>();
  const [currentLanguage, setCurrentLanguage] = useState<string>(i18n.language);

  const handleCountrySelect = (selected: AfricanCountry) => {
    setCountry(selected);
  };

  const handleLanguageSelect = (locale: string) => {
    setCurrentLanguage(locale);
    i18n.changeLanguage(locale);
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background.default }]}
      edges={['top']}
    >
      <AppBar
        title="Region & Language"
        leftAction={
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
          </TouchableOpacity>
        }
      />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {/* Country Selection */}
        <Card variant="elevated">
          <Column gap={16}>
            <Text variant="h2">
              Select Country
            </Text>
            {AFRICAN_COUNTRIES.map((countryOption) => (
              <TouchableOpacity
                key={countryOption.code}
                onPress={() => handleCountrySelect(countryOption)}
                activeOpacity={0.7}
              >
                <Row
                  justify="space-between"
                  align="center"
                  style={[
                    styles.optionRow,
                    country.code === countryOption.code && {
                      backgroundColor: theme.colors.primary.light + '20',
                    },
                  ]}
                >
                  <Row gap={12} align="center">
                    <Text style={styles.flag}>{countryOption.flag}</Text>
                    <Column>
                      <Text variant="bodyMd" emphasis="semibold">
                        {countryOption.name}
                      </Text>
                      <Text variant="caption" style={{ color: theme.colors.text.secondary }}>
                        {countryOption.currency}
                      </Text>
                    </Column>
                  </Row>
                  {country.code === countryOption.code && (
                    <Ionicons name="checkmark-circle" size={24} color={theme.colors.primary.main} />
                  )}
                </Row>
              </TouchableOpacity>
            ))}
          </Column>
        </Card>

        <Spacer size={24} />

        {/* Language Selection */}
        <Card variant="elevated">
          <Column gap={16}>
            <Text variant="h2">
              Select Language
            </Text>
            {Object.entries(LANGUAGE_LOCALES).map(([locale, name]) => (
              <TouchableOpacity
                key={locale}
                onPress={() => handleLanguageSelect(locale)}
                activeOpacity={0.7}
              >
                <Row
                  justify="space-between"
                  align="center"
                  style={[
                    styles.optionRow,
                    currentLanguage === locale && {
                      backgroundColor: theme.colors.primary.light + '20',
                    },
                  ]}
                >
                  <Text variant="bodyMd" emphasis="semibold">
                    {name}
                  </Text>
                  {currentLanguage === locale && (
                    <Ionicons name="checkmark-circle" size={24} color={theme.colors.primary.main} />
                  )}
                </Row>
              </TouchableOpacity>
            ))}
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
    fontSize: 18,
    fontWeight: '600',
  },
  optionRow: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  flag: {
    fontSize: 28,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '500',
  },
  optionSubtext: {
    fontSize: 13,
    marginTop: 2,
  },
});

