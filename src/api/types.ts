export interface Instrument {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap?: number;
  category: 'stock' | 'crypto' | 'forex' | 'commodity';
}

export interface Portfolio {
  totalValue: number;
  todayChange: number;
  todayChangePercent: number;
  holdings: Holding[];
}

export interface Holding {
  instrumentId: string;
  symbol: string;
  quantity: number;
  averagePrice: number;
  currentPrice: number;
  value: number;
  change: number;
  changePercent: number;
}

export interface MarketData {
  instruments: Instrument[];
  trending: Instrument[];
}

export interface Order {
  id: string;
  instrumentId: string;
  type: 'buy' | 'sell';
  quantity: number;
  price: number;
  status: 'pending' | 'completed' | 'cancelled';
  timestamp: number;
}

export interface Insight {
  id: string;
  type: 'portfolio' | 'market';
  title: string;
  summary: string;
  riskLevel: 'low' | 'medium' | 'high';
  timeHorizon: 'short' | 'medium' | 'long';
  createdAt: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  countryCode: string;
  baseCurrency: string;
  kycStatus: 'pending' | 'verified' | 'rejected';
  language: string;
  createdAt: number;
}

