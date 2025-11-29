import { UserProfile } from './types';

export const mockUserProfile: UserProfile = {
  id: 'user-123',
  name: 'Kwame Mensah',
  email: 'kwame.mensah@example.com',
  countryCode: 'GH',
  baseCurrency: 'GHS',
  kycStatus: 'verified',
  language: 'en',
  createdAt: Date.now() - 90 * 24 * 60 * 60 * 1000, // 90 days ago
};

