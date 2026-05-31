/**
 * Auth store using Zustand
 * Handles guest and email authentication
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { v4 as uuidv4 } from 'uuid';

interface AuthSession {
  accessToken: string;
  refreshToken?: string;
  expiresAt: number;
  userId: string;
}

interface AuthStore {
  session: AuthSession | null;
  isGuest: boolean;
  guestUuid: string | null;
  isAuthenticated: boolean;
  isInitialized: boolean;

  // Actions
  createGuestSession: (username: string) => Promise<void>;
  setAuthSession: (
    session: AuthSession,
    isGuest: boolean
  ) => Promise<void>;
  logout: () => Promise<void>;
  initializeAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      session: null,
      isGuest: false,
      guestUuid: null,
      isAuthenticated: false,
      isInitialized: false,

      createGuestSession: async (username: string) => {
        try {
          const guestUuid = uuidv4();
          // In real scenario, call backend /auth/guest endpoint
          const mockSession: AuthSession = {
            accessToken: `guest_${guestUuid}`,
            userId: uuidv4(),
            expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000, // 30 days
          };

          await SecureStore.setItemAsync(
            'guestUuid',
            guestUuid
          );
          await SecureStore.setItemAsync(
            'authToken',
            mockSession.accessToken
          );

          set({
            session: mockSession,
            isGuest: true,
            guestUuid,
            isAuthenticated: true,
            isInitialized: true,
          });
        } catch (error) {
          console.error('Guest login failed:', error);
          set({ isInitialized: true });
        }
      },

      setAuthSession: async (
        session: AuthSession,
        isGuest: boolean
      ) => {
        await AsyncStorage.setItem(
          'authToken',
          session.accessToken
        );
        set({
          session,
          isGuest,
          isAuthenticated: true,
        });
      },

      logout: async () => {
        await AsyncStorage.removeItem('authToken');
        await SecureStore.deleteItemAsync('guestUuid').catch(
          () => {}
        );
        set({
          session: null,
          isGuest: false,
          guestUuid: null,
          isAuthenticated: false,
        });
      },

      initializeAuth: async () => {
        try {
          const token = await AsyncStorage.getItem('authToken');
          if (token) {
            set({
              isAuthenticated: true,
              isInitialized: true,
            });
          } else {
            set({ isInitialized: true });
          }
        } catch (error) {
          console.error('Auth init failed:', error);
          set({ isInitialized: true });
        }
      },
    }),
    {
      name: 'auth-store',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
