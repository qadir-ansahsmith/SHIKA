import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>;
  InstrumentDetail: { instrumentId: string };
  BuyFlowStep1: { instrumentId: string };
  BuyFlowStep2: { instrumentId: string; quantity: number };
  BuyFlowReview: { instrumentId: string; quantity: number; price: number; type?: 'buy' | 'sell' };
  OrderSuccess: { instrumentId: string; quantity: number; type: 'buy' | 'sell' };
  SellFlowStep1: { instrumentId: string };
  SellFlowStep2: { instrumentId: string; quantity: number };
  DepositScreen: undefined;
  WithdrawScreen: undefined;
  InsightDetail: { insightId: string };
  BasketDetail: { basketId: string };
  LessonDetail: { lessonId: string };
  RegionLanguageSettings: undefined;
  FundingMethods: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Markets: undefined;
  Portfolio: undefined;
  Insights: undefined;
  Profile: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

