import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import localesConfig from '../../shika_full_artefacts/localization/locales.json';

// Translation resources - will be expanded with actual translations
const resources = {
  en: {
    translation: {
      app: {
        name: 'Shika',
        tagline: 'Together we grow',
      },
      common: {
        welcome: 'Welcome',
        loading: 'Loading...',
        error: 'Error',
        retry: 'Retry',
        cancel: 'Cancel',
        confirm: 'Confirm',
        back: 'Back',
        next: 'Next',
        save: 'Save',
        search: 'Search',
      },
      navigation: {
        home: 'Home',
        markets: 'Markets',
        portfolio: 'Portfolio',
        insights: 'Insights',
        profile: 'Profile',
      },
      markets: {
        title: 'Markets',
        trending: 'Trending',
        all: 'All Markets',
        searchPlaceholder: 'Search instruments...',
      },
      portfolio: {
        title: 'Portfolio',
        totalValue: 'Total Value',
        todayChange: 'Today\'s Change',
      },
      instrument: {
        buy: 'Buy',
        sell: 'Sell',
        price: 'Price',
        change: 'Change',
        changePercent: 'Change %',
        volume: 'Volume',
      },
      buy: {
        title: 'Buy',
        selectInstrument: 'Select Instrument',
        enterAmount: 'Enter Amount',
        review: 'Review Order',
        confirm: 'Confirm Purchase',
      },
    },
  },
  ak: {
    translation: {
      app: { name: 'Shika', tagline: 'Yɛn nyinaa tɔgya' },
      common: { welcome: 'Akwaaba', loading: 'Ɛreyɛ...', error: 'Nsɛmmɔne', retry: 'San bio', cancel: 'Brey', confirm: 'Hyɛ' },
      navigation: { home: 'Fie', markets: 'Nhyiam', portfolio: 'Ahonyadeɛ', insights: 'Nhyiamfo', profile: 'Nkɔmhyɛ' },
    },
  },
  ha: {
    translation: {
      app: { name: 'Shika', tagline: 'Zamu tare' },
      common: { welcome: 'Sannu', loading: 'Ana aiki...', error: 'Kuskure', retry: 'Sake', cancel: 'Soke', confirm: 'Tabbatar' },
      navigation: { home: 'Gida', markets: 'Kasuwanni', portfolio: 'Ajiya', insights: 'Fahimta', profile: 'Bayani' },
    },
  },
  yo: {
    translation: {
      app: { name: 'Shika', tagline: 'A jọgbọn' },
      common: { welcome: 'Kaabo', loading: 'N ṣiṣẹ...', error: 'Àṣìṣe', retry: 'Tún gbiyanju', cancel: 'Fagilee', confirm: 'Jẹrisi' },
      navigation: { home: 'Ile', markets: 'Oja', portfolio: 'Apoti', insights: 'Imọran', profile: 'Iwoye' },
    },
  },
};

const defaultLocale = localesConfig.defaultLocale || 'en';
const supportedLocales = localesConfig.supportedLocales || ['en'];
const deviceLocale = Localization.getLocales()[0]?.languageCode || defaultLocale;
const fallbackLocale = supportedLocales.includes(deviceLocale) ? deviceLocale : defaultLocale;

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: fallbackLocale,
    fallbackLng: defaultLocale,
    supportedLngs: supportedLocales,
    interpolation: {
      escapeValue: false,
    },
    compatibilityJSON: 'v3',
  });

export default i18n;

