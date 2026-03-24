import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { UserProfile, UserSettings } from '@/models/types';
import { DEFAULT_USER_SETTINGS, STORAGE_KEYS } from '@/lib/constants';

interface UserState {
  profile: UserProfile | null;
  hasOnboarded: boolean;

  setProfile: (data: { name: string; phone?: string; avatar?: string }) => void;
  updateSettings: (settings: Partial<UserSettings>) => void;
  setAvatar: (avatar: string | undefined) => void;
  clearProfile: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      profile: null,
      hasOnboarded: false,

      setProfile: ({ name, phone, avatar }) => {
        const existing = get().profile;
        set({
          profile: {
            name,
            phone,
            avatar: avatar ?? existing?.avatar,
            createdAt: existing?.createdAt ?? Date.now(),
            settings: existing?.settings ?? { ...DEFAULT_USER_SETTINGS },
          },
          hasOnboarded: true,
        });
      },

      updateSettings: (settings) => {
        const { profile } = get();
        if (!profile) return;
        set({
          profile: {
            ...profile,
            settings: { ...profile.settings, ...settings },
          },
        });
      },

      setAvatar: (avatar) => {
        const { profile } = get();
        if (!profile) return;
        set({ profile: { ...profile, avatar } });
      },

      clearProfile: () => {
        set({ profile: null, hasOnboarded: false });
      },
    }),
    {
      name: STORAGE_KEYS.USER,
      storage: createJSONStorage(() => {
        if (typeof window !== 'undefined') return localStorage;
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        };
      }),
    },
  ),
);
