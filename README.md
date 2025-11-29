# SHIKA - Mobile Investing App

A React Native + Expo mobile investing application built with TypeScript. SHIKA enables users to invest in African markets with an intuitive, localized experience.

## Features

- ✅ **Full Expo + TypeScript setup** - Type-safe development environment
- ✅ **Theme system** - Reads from design tokens for consistent styling
- ✅ **Component library** - Reusable UI components following design system
- ✅ **Navigation** - React Navigation 6 with fully typed navigation
- ✅ **i18n localization** - Multi-language support with auto-detection
- ✅ **Mock API layer** - Complete mock data with simulated delays
- ✅ **Context providers** - Country and theme context management
- ✅ **Comprehensive screens** - Full trading flow, portfolio, insights, and more

## Project Structure

```
SHIKA/
├── src/
│   ├── api/             # API layer (mock data and types)
│   ├── components/      # Reusable UI components
│   ├── context/         # React context providers (CountryProvider)
│   ├── locale/          # i18n localization setup
│   ├── navigation/      # Navigation configuration and types
│   ├── screens/         # Screen components
│   ├── theme/           # Theme system (colors, typography, spacing, shadows)
│   └── utils/           # Utility functions and data
├── shika_full_artefacts/  # Design tokens, blueprints, and specifications
├── App.tsx              # Main app entry point
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (optional, can use npx)
- iOS Simulator (Mac only) or Android Emulator

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npx expo start
   ```

3. **Run on your device:**
   - iOS Simulator: Press `i`
   - Android Emulator: Press `a`
   - Physical Device: Scan QR code with Expo Go app

## Screens

### Main Navigation Tabs

- **Home** (`HomeDashboard`) - Portfolio overview, trending instruments, quick actions
- **Markets** (`MarketsHome`) - Browse and search instruments by category
- **Portfolio** (`PortfolioScreen`) - View holdings and portfolio performance
- **Insights** (`InsightsScreen`) - Market insights and educational content
- **Profile** (`ProfileScreen`) - User profile and settings

### Trading Flow Screens

- **Instrument Detail** - Price charts, instrument details, buy/sell actions
- **Buy Flow Step 1** - Quick amount selection
- **Buy Flow Step 2** - Quantity input and calculation
- **Buy Flow Review** - Order confirmation before execution
- **Order Success** - Order confirmation screen
- **Sell Flow Step 1** - Sell amount selection
- **Sell Flow Step 2** - Sell quantity confirmation

### Account Management

- **Deposit** - Add funds to account
- **Withdraw** - Withdraw funds
- **Funding Methods** - Manage payment methods

### Additional Screens

- **Insight Detail** - Detailed view of market insights
- **Basket Detail** - View basket/instrument basket details
- **Lesson Detail** - Educational content details
- **Region & Language Settings** - Configure locale and region preferences

## Components

All components use the theme system and are available in `src/components/`:

**Form & Input**
- `Button` - Primary, secondary, text variants with loading states
- `InputText` - Text input with label, error, and helper text support
- `Chip` - Selectable chips with variants

**Layout**
- `Card` - Elevated and outlined card variants
- `Row` / `Column` - Flexible layout components
- `Spacer` - Spacing utility component

**Navigation**
- `AppBar` - Top app bar component
- `Navbar` - Bottom navigation bar

**Data Display**
- `InsightCard` - Financial insight cards
- `LineChart` - SVG-based line charts
- `CountryFlagChip` - Country flag display component
- `Text` - Typography component with theme support

## Theme System

The app uses a comprehensive theme system that reads from `shika_full_artefacts/design/design-tokens.json`. The theme provides:

- **Colors** - Primary, secondary, semantic colors, and more
- **Typography** - Font families, sizes, weights, and line heights
- **Spacing** - Consistent spacing scale
- **Shadows** - Elevation shadows for cards and components

Access the theme using the `useTheme()` hook:

```typescript
import { useTheme } from '../theme';

const MyComponent = () => {
  const theme = useTheme();
  // Use theme.colors, theme.typography, theme.spacing, etc.
};
```

## Localization

The app supports multiple languages with i18next:

- Supported locales are defined in `shika_full_artefacts/localization/locales.json`
- Automatically detects device language
- Falls back to English if language isn't supported
- Use the `useTranslation()` hook for translations:

```typescript
import { useTranslation } from '../locale';

const MyComponent = () => {
  const { t } = useTranslation();
  return <Text>{t('common.welcome')}</Text>;
};
```

## Context Providers

- **ThemeProvider** - Provides theme throughout the app
- **CountryProvider** - Manages country/region context

## Mock API

The mock API layer (`src/api/`) includes:

- `mockApi.ts` - API functions with simulated delays
- `mockData.ts` - Instrument and market data
- `mockUserProfile.ts` - User profile data
- `mockPortfolioData.ts` - Portfolio holdings
- `mockInsights.ts` - Market insights
- `types.ts` - TypeScript types for all data structures

Replace with actual API calls when backend is ready. The mock layer simulates real API behavior with async delays.

## Development

### Adding New Components

1. Create component in `src/components/`
2. Use `useTheme()` hook for theming
3. Export from `src/components/index.ts`
4. Follow existing component patterns

### Adding New Screens

1. Create screen in `src/screens/`
2. Add to navigation types in `src/navigation/types.ts`
3. Add route in `src/navigation/AppNavigator.tsx` or `MainTabs.tsx`
4. Add translations in `src/locale/i18n.ts`

### Updating Theme

1. Update `shika_full_artefacts/design/design-tokens.json`
2. The theme system will automatically pick up changes (may require app restart)

### Adding Translations

1. Update translation files in `src/locale/`
2. Add locale support in `shika_full_artefacts/localization/locales.json` if needed

## Tech Stack

- **React Native** - 0.81.5
- **Expo** - 54.0.0
- **TypeScript** - 5.9.2
- **React Navigation** - 6.x
- **i18next** - 23.x
- **React** - 19.1.0
- **Zustand** - 4.5.2 (state management)

## Scripts

```bash
npm start          # Start Expo dev server
npm run android    # Start with Android
npm run ios        # Start with iOS
npm run web        # Start web version
```

## License

Private project.

