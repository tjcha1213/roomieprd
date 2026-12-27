import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from 'react';
import { DemoProfile, Role } from '../types';

type AppContextValue = {
  role: Role;
  setRole: (role: Role) => void;
  savedIds: string[];
  toggleSaved: (id: string) => void;
  profiles: DemoProfile[];
  addProfile: (profile: Omit<DemoProfile, 'id' | 'status'>) => boolean;
  removeProfile: (id: string) => void;
  hydrated: boolean;
};

const AppContext = createContext<AppContextValue | null>(null);
const STORAGE_KEY = 'bahay-trust-demo-state-v1';

export function AppProvider({ children }: PropsWithChildren) {
  const [role, setRoleState] = useState<Role>('renter');
  const [savedIds, setSavedIds] = useState<string[]>(['makati-loft']);
  const [profiles, setProfiles] = useState<DemoProfile[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!raw) return;
        const stored = JSON.parse(raw) as { role?: Role; savedIds?: string[]; profiles?: DemoProfile[] };
        if (stored.role) setRoleState(stored.role);
        if (stored.savedIds) setSavedIds(stored.savedIds);
        if (stored.profiles) setProfiles(stored.profiles.slice(0, 10));
      })
      .catch(() => undefined)
      .finally(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ role, savedIds, profiles })).catch(() => undefined);
  }, [hydrated, profiles, role, savedIds]);

  const value = useMemo<AppContextValue>(() => ({
    role,
    setRole: setRoleState,
    savedIds,
    toggleSaved: (id) => setSavedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]),
    profiles,
    addProfile: (profile) => {
      if (profiles.length >= 10) return false;
      setProfiles((current) => [...current, { ...profile, id: `${Date.now()}`, status: 'New' }]);
      return true;
    },
    removeProfile: (id) => setProfiles((current) => current.filter((profile) => profile.id !== id)),
    hydrated,
  }), [hydrated, profiles, role, savedIds]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp must be used within AppProvider');
  return value;
}
