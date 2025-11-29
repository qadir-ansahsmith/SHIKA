import { Instrument, Portfolio, MarketData } from './types';

export const mockInstruments: Instrument[] = [
  {
    id: '1',
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 175.50,
    change: 2.30,
    changePercent: 1.33,
    volume: 45234567,
    marketCap: 2800000000000,
    category: 'stock',
  },
  {
    id: '2',
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 45230.50,
    change: -1234.20,
    changePercent: -2.66,
    volume: 1234567890,
    category: 'crypto',
  },
  {
    id: '3',
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    price: 378.90,
    change: 5.60,
    changePercent: 1.50,
    volume: 23456789,
    marketCap: 2800000000000,
    category: 'stock',
  },
  {
    id: '4',
    symbol: 'ETH',
    name: 'Ethereum',
    price: 2456.78,
    change: 45.32,
    changePercent: 1.88,
    volume: 987654321,
    category: 'crypto',
  },
  {
    id: '5',
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 142.35,
    change: -1.20,
    changePercent: -0.84,
    volume: 12345678,
    marketCap: 1800000000000,
    category: 'stock',
  },
];

export const mockPortfolio: Portfolio = {
  totalValue: 125430.50,
  todayChange: 2345.60,
  todayChangePercent: 1.91,
  holdings: [
    {
      instrumentId: '1',
      symbol: 'AAPL',
      quantity: 50,
      averagePrice: 165.00,
      currentPrice: 175.50,
      value: 8775.00,
      change: 525.00,
      changePercent: 6.36,
    },
    {
      instrumentId: '2',
      symbol: 'BTC',
      quantity: 0.5,
      averagePrice: 42000.00,
      currentPrice: 45230.50,
      value: 22615.25,
      change: 1615.25,
      changePercent: 7.69,
    },
    {
      instrumentId: '3',
      symbol: 'MSFT',
      quantity: 25,
      averagePrice: 350.00,
      currentPrice: 378.90,
      value: 9472.50,
      change: 722.50,
      changePercent: 8.26,
    },
  ],
};

export const mockMarketData: MarketData = {
  instruments: mockInstruments,
  trending: [mockInstruments[0], mockInstruments[2], mockInstruments[3]],
};

