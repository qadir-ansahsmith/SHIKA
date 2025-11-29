# Quick Start Guide

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the Expo development server:**
   ```bash
   npx expo start
   ```

3. **Run on your device:**
   - iOS Simulator: Press `i`
   - Android Emulator: Press `a`
   - Physical Device: Scan QR code with Expo Go app

## Project Overview

### ✅ Completed Features

1. **Theme System**
   - Reads from `shika_full_artefacts/design/design-tokens.json`
   - Comprehensive color, spacing, typography, and shadow tokens
   - ThemeProvider with useTheme() hook

2. **Component Library**
   - Button (with variants, sizes, loading states)
   - Card (elevated, outlined variants)
   - InputText (with label, error, helper text)
   - Chip (selectable, variants)
   - AppBar & Navbar
   - Layout components (Row, Column, Spacer)
   - InsightCard (for financial data display)
   - LineChart (SVG-based charting)

3. **Navigation**
   - Bottom tab navigation (Home, Markets, Portfolio, Insights, Profile)
   - Stack navigation for detail screens and buy flow
   - Fully typed with TypeScript

4. **Localization (i18n)**
   - Reads supported locales from `shika_full_artefacts/localization/locales.json`
   - Auto-detects device language
   - Fallback to English
   - Translation hook: useTranslation()

5. **Mock API**
   - Complete mock data layer
   - Simulates API delays
   - Types defined for all data structures

6. **Screens**
   - HomeDashboard (portfolio overview, trending instruments)
   - MarketsHome (instrument list, search, categories)
   - InstrumentDetailScreen (price, chart, buy action)
   - BuyFlowStep1 (quick amount selection)
   - BuyFlowStep2 (quantity input)
   - BuyFlowReview (order confirmation)
   - PortfolioScreen (placeholder)
   - InsightsScreen (placeholder)
   - ProfileScreen (placeholder)

## Architecture

- **TypeScript**: Full type safety throughout
- **React Navigation 6**: Latest navigation library
- **Expo**: Managed workflow for easy development
- **i18next**: Professional i18n solution
- **Design Tokens**: Centralized design system

## Next Steps

1. **Backend Integration**: Replace mock API with real endpoints
2. **State Management**: Add Zustand stores if needed for complex state
3. **Error Handling**: Add global error boundary
4. **Testing**: Add unit and integration tests
5. **Complete Screens**: Finish Portfolio, Insights, Profile screens
6. **Additional Features**: Based on requirements

## Notes

- All components follow the design tokens
- Theme can be extended by updating design-tokens.json
- Navigation is fully typed for better DX
- Mock API can be swapped for real API with minimal changes

