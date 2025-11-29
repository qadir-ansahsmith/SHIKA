import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from './types';
import { MainTabs } from './MainTabs';
import { InstrumentDetailScreen } from '../screens/InstrumentDetailScreen';
import { BuyFlowStep1Screen } from '../screens/BuyFlowStep1Screen';
import { BuyFlowStep2Screen } from '../screens/BuyFlowStep2Screen';
import { BuyFlowReviewScreen } from '../screens/BuyFlowReviewScreen';
import { OrderSuccessScreen } from '../screens/OrderSuccessScreen';
import { SellFlowStep1Screen } from '../screens/SellFlowStep1Screen';
import { SellFlowStep2Screen } from '../screens/SellFlowStep2Screen';
import { DepositScreen } from '../screens/DepositScreen';
import { WithdrawScreen } from '../screens/WithdrawScreen';
import { InsightDetailScreen } from '../screens/InsightDetailScreen';
import { BasketDetailScreen } from '../screens/BasketDetailScreen';
import { LessonDetailScreen } from '../screens/LessonDetailScreen';
import { RegionLanguageSettingsScreen } from '../screens/RegionLanguageSettingsScreen';
import { FundingMethodsScreen } from '../screens/FundingMethodsScreen';

const Stack = createStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen
          name="InstrumentDetail"
          component={InstrumentDetailScreen}
          options={{
            headerShown: true,
            title: '',
          }}
        />
        <Stack.Screen
          name="BuyFlowStep1"
          component={BuyFlowStep1Screen}
          options={{
            headerShown: true,
            title: 'Buy',
          }}
        />
        <Stack.Screen
          name="BuyFlowStep2"
          component={BuyFlowStep2Screen}
          options={{
            headerShown: true,
            title: 'Buy',
          }}
        />
        <Stack.Screen
          name="BuyFlowReview"
          component={BuyFlowReviewScreen}
          options={{
            headerShown: true,
            title: 'Review Order',
          }}
        />
        <Stack.Screen
          name="OrderSuccess"
          component={OrderSuccessScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="SellFlowStep1"
          component={SellFlowStep1Screen}
          options={{
            headerShown: true,
            title: 'Sell',
          }}
        />
        <Stack.Screen
          name="SellFlowStep2"
          component={SellFlowStep2Screen}
          options={{
            headerShown: true,
            title: 'Sell',
          }}
        />
        <Stack.Screen
          name="DepositScreen"
          component={DepositScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="WithdrawScreen"
          component={WithdrawScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="InsightDetail"
          component={InsightDetailScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="BasketDetail"
          component={BasketDetailScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="LessonDetail"
          component={LessonDetailScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="RegionLanguageSettings"
          component={RegionLanguageSettingsScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="FundingMethods"
          component={FundingMethodsScreen}
          options={{
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

