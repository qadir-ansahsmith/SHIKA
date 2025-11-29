// African country, currency, and market data utilities

export interface AfricanCountry {
  code: string;
  name: string;
  flag: string; // Emoji flag
  currency: string;
  currencySymbol: string;
  locale: string; // i18n locale code
  language: string; // Display name
  mobileMoneyProviders: string[];
  indexName: string;
  exchangeName: string;
}

export interface MarketPerformance {
  countryCode: string;
  changePercent: number;
}

export interface CountryExposure {
  countryCode: string;
  percentage: number;
}

export interface ThematicBasket {
  id: string;
  name: string;
  subtitle: string;
  ytdPercent: number;
  description: string;
}

export interface AfricanStock {
  id: string;
  symbol: string;
  name: string;
  countryCode: string;
  price: number;
  change: number;
  changePercent: number;
  currency: string;
  category: string;
}

export const AFRICAN_COUNTRIES: AfricanCountry[] = [
  {
    code: 'GH',
    name: 'Ghana',
    flag: '🇬🇭',
    currency: 'GHS',
    currencySymbol: '₵',
    locale: 'ak',
    language: 'Twi',
    mobileMoneyProviders: ['MTN Mobile Money', 'Vodafone Cash', 'AirtelTigo Money'],
    indexName: 'GSE All-Share',
    exchangeName: 'GSE',
  },
  {
    code: 'NG',
    name: 'Nigeria',
    flag: '🇳🇬',
    currency: 'NGN',
    currencySymbol: '₦',
    locale: 'ha',
    language: 'Hausa',
    mobileMoneyProviders: ['MTN Mobile Money', 'GTBank *737', 'Access Bank'],
    indexName: 'NSE 30',
    exchangeName: 'NSE',
  },
  {
    code: 'KE',
    name: 'Kenya',
    flag: '🇰🇪',
    currency: 'KES',
    currencySymbol: 'KSh',
    locale: 'sw',
    language: 'Swahili',
    mobileMoneyProviders: ['M-Pesa', 'Airtel Money', 'Equitel'],
    indexName: 'NSE 20',
    exchangeName: 'NSE Kenya',
  },
  {
    code: 'ZA',
    name: 'South Africa',
    flag: '🇿🇦',
    currency: 'ZAR',
    currencySymbol: 'R',
    locale: 'xh',
    language: 'Xhosa',
    mobileMoneyProviders: ['MTN Mobile Money', 'Vodacom M-Pesa'],
    indexName: 'JSE All-Share',
    exchangeName: 'JSE',
  },
  {
    code: 'EG',
    name: 'Egypt',
    flag: '🇪🇬',
    currency: 'EGP',
    currencySymbol: 'E£',
    locale: 'ar',
    language: 'Arabic',
    mobileMoneyProviders: ['Orange Money', 'Etisalat Cash', 'Vodafone Cash'],
    indexName: 'EGX 30',
    exchangeName: 'EGX',
  },
  {
    code: 'ET',
    name: 'Ethiopia',
    flag: '🇪🇹',
    currency: 'ETB',
    currencySymbol: 'Br',
    locale: 'am',
    language: 'Amharic',
    mobileMoneyProviders: ['M-Pesa', 'M-Birr', 'CBE Birr'],
    indexName: 'ESE All-Share',
    exchangeName: 'ESE',
  },
];

export const LANGUAGE_LOCALES: { [key: string]: string } = {
  'ak': 'Twi',
  'ha': 'Hausa',
  'yo': 'Yoruba',
  'am': 'Amharic',
  'ar': 'Arabic',
  'fr': 'French',
  'ga': 'Ga',
  'xh': 'Xhosa',
  'af': 'Afrikaans',
  'ln': 'Lingala',
};

// Default to Ghana for demo
export const DEFAULT_COUNTRY: AfricanCountry = AFRICAN_COUNTRIES[0];

export const getCountryByCode = (code: string): AfricanCountry | undefined => {
  return AFRICAN_COUNTRIES.find((c) => c.code === code);
};

export const getCountryByLocale = (locale: string): AfricanCountry | undefined => {
  return AFRICAN_COUNTRIES.find((c) => c.locale === locale) || DEFAULT_COUNTRY;
};

// Mock market performance data
export const getTodayMarkets = (): MarketPerformance[] => {
  return [
    { countryCode: 'GH', changePercent: 1.2 },
    { countryCode: 'NG', changePercent: -0.4 },
    { countryCode: 'KE', changePercent: 0.7 },
    { countryCode: 'ZA', changePercent: 0.3 },
    { countryCode: 'EG', changePercent: -0.1 },
    { countryCode: 'ET', changePercent: 0.9 },
  ];
};

// Mock country exposure data
export const getCountryExposure = (): CountryExposure[] => {
  return [
    { countryCode: 'GH', percentage: 35 },
    { countryCode: 'NG', percentage: 28 },
    { countryCode: 'KE', percentage: 22 },
    { countryCode: 'ZA', percentage: 10 },
    { countryCode: 'EG', percentage: 5 },
  ];
};

// Thematic baskets
export const THEMATIC_BASKETS: ThematicBasket[] = [
  {
    id: 'african-banks',
    name: 'African Banks',
    subtitle: 'Top financial institutions across the continent',
    ytdPercent: 12.5,
    description: 'Diversified exposure to leading African banking stocks',
  },
  {
    id: 'telcos-mobile-money',
    name: 'Telcos & Mobile Money',
    subtitle: 'Telecom and fintech leaders driving digital inclusion',
    ytdPercent: 18.3,
    description: 'Companies at the forefront of mobile money and telecommunications',
  },
  {
    id: 'agri-food',
    name: 'Agri & Food',
    subtitle: 'Agricultural production and food security solutions',
    ytdPercent: 8.7,
    description: 'Investments in Africa\'s agricultural and food processing sector',
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure',
    subtitle: 'Power, transport, and urban development projects',
    ytdPercent: 15.2,
    description: 'Infrastructure development driving economic growth',
  },
];

// Mock African stocks by country
export const getAfricanStocks = (countryCode: string): AfricanStock[] => {
  const stocksByCountry: { [key: string]: AfricanStock[] } = {
    GH: [
      {
        id: 'gcb',
        symbol: 'GCB',
        name: 'GCB Bank Limited',
        countryCode: 'GH',
        price: 4.85,
        change: 0.12,
        changePercent: 2.54,
        currency: 'GHS',
        category: 'stock',
      },
      {
        id: 'mtngh',
        symbol: 'MTNGH',
        name: 'MTN Ghana',
        countryCode: 'GH',
        price: 1.42,
        change: -0.03,
        changePercent: -2.07,
        currency: 'GHS',
        category: 'stock',
      },
      {
        id: 'calbank',
        symbol: 'CAL',
        name: 'CAL Bank',
        countryCode: 'GH',
        price: 0.95,
        change: 0.05,
        changePercent: 5.56,
        currency: 'GHS',
        category: 'stock',
      },
      {
        id: 'fanmilk',
        symbol: 'FML',
        name: 'FanMilk Limited',
        countryCode: 'GH',
        price: 2.10,
        change: 0.08,
        changePercent: 3.96,
        currency: 'GHS',
        category: 'stock',
      },
      {
        id: 'tbl',
        symbol: 'TBL',
        name: 'Trust Bank Limited',
        countryCode: 'GH',
        price: 0.52,
        change: -0.01,
        changePercent: -1.89,
        currency: 'GHS',
        category: 'stock',
      },
    ],
    NG: [
      {
        id: 'gtbank',
        symbol: 'GTB',
        name: 'Guaranty Trust Bank',
        countryCode: 'NG',
        price: 28.50,
        change: 0.85,
        changePercent: 3.07,
        currency: 'NGN',
        category: 'stock',
      },
      {
        id: 'zenith',
        symbol: 'ZENITH',
        name: 'Zenith Bank',
        countryCode: 'NG',
        price: 32.75,
        change: -0.45,
        changePercent: -1.35,
        currency: 'NGN',
        category: 'stock',
      },
      {
        id: 'access',
        symbol: 'ACCESS',
        name: 'Access Bank',
        countryCode: 'NG',
        price: 12.20,
        change: 0.30,
        changePercent: 2.52,
        currency: 'NGN',
        category: 'stock',
      },
      {
        id: 'dangote',
        symbol: 'DANGCEM',
        name: 'Dangote Cement',
        countryCode: 'NG',
        price: 245.00,
        change: 5.50,
        changePercent: 2.30,
        currency: 'NGN',
        category: 'stock',
      },
      {
        id: 'mtnn',
        symbol: 'MTNN',
        name: 'MTN Nigeria',
        countryCode: 'NG',
        price: 185.50,
        change: -2.10,
        changePercent: -1.12,
        currency: 'NGN',
        category: 'stock',
      },
    ],
    KE: [
      {
        id: 'safaricom',
        symbol: 'SAFCOM',
        name: 'Safaricom',
        countryCode: 'KE',
        price: 28.75,
        change: 0.45,
        changePercent: 1.59,
        currency: 'KES',
        category: 'stock',
      },
      {
        id: 'equity',
        symbol: 'EQTY',
        name: 'Equity Bank',
        countryCode: 'KE',
        price: 42.30,
        change: 0.80,
        changePercent: 1.93,
        currency: 'KES',
        category: 'stock',
      },
      {
        id: 'kcb',
        symbol: 'KCB',
        name: 'KCB Bank',
        countryCode: 'KE',
        price: 38.20,
        change: -0.25,
        changePercent: -0.65,
        currency: 'KES',
        category: 'stock',
      },
      {
        id: 'coop',
        symbol: 'COOP',
        name: 'Cooperative Bank',
        countryCode: 'KE',
        price: 14.50,
        change: 0.20,
        changePercent: 1.40,
        currency: 'KES',
        category: 'stock',
      },
      {
        id: 'bamburi',
        symbol: 'BAMB',
        name: 'Bamburi Cement',
        countryCode: 'KE',
        price: 48.90,
        change: 1.10,
        changePercent: 2.30,
        currency: 'KES',
        category: 'stock',
      },
    ],
    ZA: [
      {
        id: 'naspers',
        symbol: 'NPN',
        name: 'Naspers',
        countryCode: 'ZA',
        price: 2895.50,
        change: 45.20,
        changePercent: 1.59,
        currency: 'ZAR',
        category: 'stock',
      },
      {
        id: 'sasol',
        symbol: 'SOL',
        name: 'Sasol',
        countryCode: 'ZA',
        price: 245.80,
        change: -3.50,
        changePercent: -1.40,
        currency: 'ZAR',
        category: 'stock',
      },
      {
        id: 'mtnza',
        symbol: 'MTN',
        name: 'MTN Group',
        countryCode: 'ZA',
        price: 108.40,
        change: 1.80,
        changePercent: 1.69,
        currency: 'ZAR',
        category: 'stock',
      },
      {
        id: 'standard',
        symbol: 'SBK',
        name: 'Standard Bank',
        countryCode: 'ZA',
        price: 165.30,
        change: 2.10,
        changePercent: 1.29,
        currency: 'ZAR',
        category: 'stock',
      },
      {
        id: 'vodacom',
        symbol: 'VOD',
        name: 'Vodacom',
        countryCode: 'ZA',
        price: 132.50,
        change: -0.80,
        changePercent: -0.60,
        currency: 'ZAR',
        category: 'stock',
      },
    ],
    EG: [
      {
        id: 'cib',
        symbol: 'COMI',
        name: 'Commercial International Bank',
        countryCode: 'EG',
        price: 78.50,
        change: 1.20,
        changePercent: 1.55,
        currency: 'EGP',
        category: 'stock',
      },
      {
        id: 'egytel',
        symbol: 'ETEL',
        name: 'Telecom Egypt',
        countryCode: 'EG',
        price: 22.30,
        change: -0.15,
        changePercent: -0.67,
        currency: 'EGP',
        category: 'stock',
      },
      {
        id: 'orascom',
        symbol: 'OCIC',
        name: 'Orascom Construction',
        countryCode: 'EG',
        price: 45.80,
        change: 0.65,
        changePercent: 1.44,
        currency: 'EGP',
        category: 'stock',
      },
      {
        id: 'gsk',
        symbol: 'GSHC',
        name: 'GB Auto',
        countryCode: 'EG',
        price: 12.40,
        change: 0.20,
        changePercent: 1.64,
        currency: 'EGP',
        category: 'stock',
      },
      {
        id: 'egbank',
        symbol: 'CEGB',
        name: 'Egyptian Bank',
        countryCode: 'EG',
        price: 18.90,
        change: -0.10,
        changePercent: -0.53,
        currency: 'EGP',
        category: 'stock',
      },
    ],
    ET: [
      {
        id: 'eth-tele',
        symbol: 'ETEL',
        name: 'Ethio Telecom',
        countryCode: 'ET',
        price: 45.50,
        change: 0.75,
        changePercent: 1.68,
        currency: 'ETB',
        category: 'stock',
      },
      {
        id: 'cbe',
        symbol: 'CBE',
        name: 'Commercial Bank of Ethiopia',
        countryCode: 'ET',
        price: 32.80,
        change: 0.40,
        changePercent: 1.23,
        currency: 'ETB',
        category: 'stock',
      },
      {
        id: 'dashen',
        symbol: 'DASH',
        name: 'Dashen Bank',
        countryCode: 'ET',
        price: 28.60,
        change: -0.20,
        changePercent: -0.69,
        currency: 'ETB',
        category: 'stock',
      },
      {
        id: 'awash',
        symbol: 'AWASH',
        name: 'Awash Bank',
        countryCode: 'ET',
        price: 24.30,
        change: 0.30,
        changePercent: 1.25,
        currency: 'ETB',
        category: 'stock',
      },
      {
        id: 'ethio-airlines',
        symbol: 'ETAL',
        name: 'Ethiopian Airlines',
        countryCode: 'ET',
        price: 58.90,
        change: 1.20,
        changePercent: 2.08,
        currency: 'ETB',
        category: 'stock',
      },
    ],
  };

  return stocksByCountry[countryCode] || stocksByCountry['GH'];
};

// Format currency based on country
export const formatCurrency = (amount: number, country: AfricanCountry): string => {
  return `${country.currencySymbol}${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

