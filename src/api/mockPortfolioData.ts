import { Portfolio, Holding } from './types';

// Enhanced portfolio with African holdings
export const mockAfricanPortfolio: Portfolio = {
  totalValue: 125430.50,
  todayChange: 2345.60,
  todayChangePercent: 1.91,
  holdings: [
    // Ghana holdings
    {
      instrumentId: 'gcb',
      symbol: 'GCB',
      name: 'GCB Bank Limited',
      quantity: 200,
      averagePrice: 4.50,
      currentPrice: 4.85,
      value: 970.00,
      change: 70.00,
      changePercent: 7.78,
    },
    {
      instrumentId: 'mtngh',
      symbol: 'MTNGH',
      name: 'MTN Ghana',
      quantity: 500,
      averagePrice: 1.35,
      currentPrice: 1.42,
      value: 710.00,
      change: 35.00,
      changePercent: 5.19,
    },
    // Nigeria holdings
    {
      instrumentId: 'gtbank',
      symbol: 'GTB',
      name: 'Guaranty Trust Bank',
      quantity: 150,
      averagePrice: 27.00,
      currentPrice: 28.50,
      value: 4275.00,
      change: 225.00,
      changePercent: 5.56,
    },
    {
      instrumentId: 'access',
      symbol: 'ACCESS',
      name: 'Access Bank',
      quantity: 300,
      averagePrice: 11.80,
      currentPrice: 12.20,
      value: 3660.00,
      change: 120.00,
      changePercent: 3.39,
    },
    {
      instrumentId: 'mtnn',
      symbol: 'MTNN',
      name: 'MTN Nigeria',
      quantity: 100,
      averagePrice: 180.00,
      currentPrice: 185.50,
      value: 18550.00,
      change: 550.00,
      changePercent: 3.06,
    },
    // Kenya holdings
    {
      instrumentId: 'safaricom',
      symbol: 'SAFCOM',
      name: 'Safaricom',
      quantity: 250,
      averagePrice: 27.50,
      currentPrice: 28.75,
      value: 7187.50,
      change: 312.50,
      changePercent: 4.55,
    },
    {
      instrumentId: 'equity',
      symbol: 'EQTY',
      name: 'Equity Bank',
      quantity: 150,
      averagePrice: 40.00,
      currentPrice: 42.30,
      value: 6345.00,
      change: 345.00,
      changePercent: 5.75,
    },
    // South Africa holdings
    {
      instrumentId: 'mtnza',
      symbol: 'MTN',
      name: 'MTN Group',
      quantity: 80,
      averagePrice: 105.00,
      currentPrice: 108.40,
      value: 8672.00,
      change: 272.00,
      changePercent: 3.24,
    },
    {
      instrumentId: 'standard',
      symbol: 'SBK',
      name: 'Standard Bank',
      quantity: 45,
      averagePrice: 160.00,
      currentPrice: 165.30,
      value: 7438.50,
      change: 238.50,
      changePercent: 3.31,
    },
  ],
};

export interface SectorBreakdown {
  sector: string;
  percentage: number;
  value: number;
}

export interface CountryBreakdown {
  countryCode: string;
  percentage: number;
  value: number;
}

export const getSectorBreakdown = (holdings: Holding[]): SectorBreakdown[] => {
  const sectors: { [key: string]: { value: number } } = {};
  const total = holdings.reduce((sum, h) => sum + h.value, 0);

  holdings.forEach((holding) => {
    let sector = 'Other';
    if (holding.symbol.includes('GTB') || holding.symbol.includes('ACCESS') || holding.symbol === 'GCB' || holding.symbol === 'EQTY' || holding.symbol === 'SBK' || holding.symbol === 'KCB') {
      sector = 'Banks';
    } else if (holding.symbol.includes('MTN') || holding.symbol === 'SAFCOM') {
      sector = 'Telcos & Mobile Money';
    } else if (holding.symbol === 'BAMB') {
      sector = 'Infrastructure';
    }

    if (!sectors[sector]) {
      sectors[sector] = { value: 0 };
    }
    sectors[sector].value += holding.value;
  });

  return Object.entries(sectors)
    .map(([sector, data]) => ({
      sector,
      percentage: (data.value / total) * 100,
      value: data.value,
    }))
    .sort((a, b) => b.value - a.value);
};

export const getCountryBreakdown = (holdings: Holding[]): CountryBreakdown[] => {
  const countries: { [key: string]: { value: number } } = {};
  const total = holdings.reduce((sum, h) => sum + h.value, 0);

  holdings.forEach((holding) => {
    let countryCode = 'GH';
    if (holding.symbol === 'GTB' || holding.symbol === 'ACCESS' || holding.symbol === 'MTNN') {
      countryCode = 'NG';
    } else if (holding.symbol === 'SAFCOM' || holding.symbol === 'EQTY') {
      countryCode = 'KE';
    } else if (holding.symbol === 'MTN' || holding.symbol === 'SBK') {
      countryCode = 'ZA';
    }

    if (!countries[countryCode]) {
      countries[countryCode] = { value: 0 };
    }
    countries[countryCode].value += holding.value;
  });

  return Object.entries(countries)
    .map(([countryCode, data]) => ({
      countryCode,
      percentage: (data.value / total) * 100,
      value: data.value,
    }))
    .sort((a, b) => b.value - a.value);
};

