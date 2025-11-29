import { Insight } from './types';

export const mockInsights: Insight[] = [
  // Portfolio Insights
  {
    id: 'portfolio-1',
    type: 'portfolio',
    title: 'Strong Performance in Ghana Banking',
    summary: 'Your GCB Bank holdings have outperformed the market by 12.5% this quarter. Consider rebalancing to maintain diversification.',
    riskLevel: 'medium',
    timeHorizon: 'medium',
    createdAt: Date.now() - 86400000, // 1 day ago
  },
  {
    id: 'portfolio-2',
    type: 'portfolio',
    title: 'Nigeria Exposure Above Target',
    summary: 'Your portfolio has 35% exposure to Nigeria. Consider diversifying into Kenya and South Africa to reduce country risk.',
    riskLevel: 'low',
    timeHorizon: 'long',
    createdAt: Date.now() - 172800000, // 2 days ago
  },
  {
    id: 'portfolio-3',
    type: 'portfolio',
    title: 'Telecom Sector Momentum',
    summary: 'MTN holdings across Ghana and Nigeria are showing strong growth. Mobile money adoption is driving sector expansion.',
    riskLevel: 'low',
    timeHorizon: 'medium',
    createdAt: Date.now() - 259200000, // 3 days ago
  },
  // Market Insights
  {
    id: 'market-1',
    type: 'market',
    title: 'Kenyan Banks Seeing Higher Volumes',
    summary: 'Trading volumes in Kenyan banking stocks increased 28% this week. Equity Bank and KCB leading the rally on strong earnings expectations.',
    riskLevel: 'medium',
    timeHorizon: 'short',
    createdAt: Date.now() - 3600000, // 1 hour ago
  },
  {
    id: 'market-2',
    type: 'market',
    title: 'Ghana GSE Liquidity Improving',
    summary: 'The Ghana Stock Exchange is showing improved liquidity with daily trading volumes up 15% month-over-month. Increased foreign investor interest.',
    riskLevel: 'low',
    timeHorizon: 'medium',
    createdAt: Date.now() - 7200000, // 2 hours ago
  },
  {
    id: 'market-3',
    type: 'market',
    title: 'Nigerian Banking Sector Recovery',
    summary: 'Nigerian banks are rebounding after policy changes. GTBank and Access Bank showing strong fundamentals. Foreign exchange stability improving.',
    riskLevel: 'medium',
    timeHorizon: 'medium',
    createdAt: Date.now() - 10800000, // 3 hours ago
  },
  {
    id: 'market-4',
    type: 'market',
    title: 'South Africa Infrastructure Momentum',
    summary: 'Infrastructure and construction stocks in South Africa gaining momentum as government spending increases. Infrastructure thematic basket up 8.2% YTD.',
    riskLevel: 'low',
    timeHorizon: 'long',
    createdAt: Date.now() - 18000000, // 5 hours ago
  },
];

