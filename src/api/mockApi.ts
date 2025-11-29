import { Instrument, Portfolio, MarketData, Order, Insight, UserProfile } from './types';
import { mockInstruments, mockPortfolio, mockMarketData } from './mockData';
import { mockInsights } from './mockInsights';
import { mockAfricanPortfolio } from './mockPortfolioData';
import { mockUserProfile } from './mockUserProfile';

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockApi = {
  // Market data
  async getMarketData(): Promise<MarketData> {
    await delay(500);
    return mockMarketData;
  },

  async getInstruments(): Promise<Instrument[]> {
    await delay(300);
    return mockInstruments;
  },

  async getInstrument(id: string): Promise<Instrument | null> {
    await delay(200);
    return mockInstruments.find((inst) => inst.id === id) || null;
  },

  async searchInstruments(query: string): Promise<Instrument[]> {
    await delay(300);
    const lowerQuery = query.toLowerCase();
    return mockInstruments.filter(
      (inst) =>
        inst.symbol.toLowerCase().includes(lowerQuery) ||
        inst.name.toLowerCase().includes(lowerQuery)
    );
  },

  // Portfolio
  async getPortfolio(): Promise<Portfolio> {
    await delay(400);
    return mockAfricanPortfolio;
  },

  // Insights
  async getInsights(): Promise<Insight[]> {
    await delay(400);
    return mockInsights;
  },

  async getPortfolioInsights(): Promise<Insight[]> {
    await delay(300);
    return mockInsights.filter((insight) => insight.type === 'portfolio');
  },

  async getMarketInsights(): Promise<Insight[]> {
    await delay(300);
    return mockInsights.filter((insight) => insight.type === 'market');
  },

  // User Profile
  async getUserProfile(): Promise<UserProfile> {
    await delay(300);
    return mockUserProfile;
  },

  // Orders
  async placeOrder(order: Omit<Order, 'id' | 'timestamp' | 'status'>): Promise<Order> {
    await delay(1000);
    return {
      ...order,
      id: `order_${Date.now()}`,
      timestamp: Date.now(),
      status: 'completed',
    };
  },

  async getOrders(): Promise<Order[]> {
    await delay(300);
    return [];
  },
};

