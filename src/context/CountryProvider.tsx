import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AfricanCountry, DEFAULT_COUNTRY } from '../utils/africaData';

interface CountryContextValue {
  country: AfricanCountry;
  setCountry: (country: AfricanCountry) => void;
}

const CountryContext = createContext<CountryContextValue | undefined>(undefined);

export interface CountryProviderProps {
  children: ReactNode;
}

export const CountryProvider: React.FC<CountryProviderProps> = ({ children }) => {
  const [country, setCountry] = useState<AfricanCountry>(DEFAULT_COUNTRY);

  return (
    <CountryContext.Provider value={{ country, setCountry }}>
      {children}
    </CountryContext.Provider>
  );
};

export const useCountry = (): CountryContextValue => {
  const context = useContext(CountryContext);
  if (!context) {
    throw new Error('useCountry must be used within a CountryProvider');
  }
  return context;
};

