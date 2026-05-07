import { createContext, useContext, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage';

const UserContext = createContext(null);
const PROFILES_KEY = 'streamvault.profiles';
const ACTIVE_PROFILE_KEY = 'streamvault.activeProfile';

const defaultProfiles = [
  { id: 'alex', name: 'Alex', avatar: 'https://api.dicebear.com/8.x/thumbs/svg?seed=Alex' },
  { id: 'maya', name: 'Maya', avatar: 'https://api.dicebear.com/8.x/thumbs/svg?seed=Maya' },
  { id: 'kids', name: 'Kids', avatar: 'https://api.dicebear.com/8.x/thumbs/svg?seed=Kids' }
];

export function UserProvider({ children }) {
  const [profiles, setProfiles] = useState(() => readStorage(PROFILES_KEY, defaultProfiles));
  const [activeProfile, setActiveProfile] = useState(() => readStorage(ACTIVE_PROFILE_KEY, null));

  const persistProfiles = (nextProfiles) => {
    setProfiles(nextProfiles);
    writeStorage(PROFILES_KEY, nextProfiles);
  };

  const selectProfile = (profile) => {
    setActiveProfile(profile);
    writeStorage(ACTIVE_PROFILE_KEY, profile);
  };

  const clearProfile = () => {
    localStorage.removeItem(ACTIVE_PROFILE_KEY);
    setActiveProfile(null);
  };

  const addProfile = (profile) => {
    const nextProfiles = [...profiles, { ...profile, id: crypto.randomUUID() }];
    persistProfiles(nextProfiles);
  };

  const scopedKey = (suffix) => `streamvault.${activeProfile?.id || 'guest'}.${suffix}`;

  const getProgress = (movieId) => {
    const progress = readStorage(scopedKey('progress'), {});
    return progress[movieId] || { playedSeconds: 0, played: 0 };
  };

  const saveProgress = (movieId, value) => {
    const progress = readStorage(scopedKey('progress'), {});
    writeStorage(scopedKey('progress'), {
      ...progress,
      [movieId]: {
        ...progress[movieId],
        ...value,
        updatedAt: Date.now()
      }
    });
  };

  const getAllProgress = () => readStorage(scopedKey('progress'), {});

  const toggleMyList = (movie) => {
    const list = readStorage(scopedKey('myList'), []);
    const exists = list.some((item) => item.id === movie.id);
    const nextList = exists ? list.filter((item) => item.id !== movie.id) : [movie, ...list];
    writeStorage(scopedKey('myList'), nextList);
    return nextList;
  };

  const getMyList = () => readStorage(scopedKey('myList'), []);

  const value = {
    profiles,
    activeProfile,
    selectProfile,
    clearProfile,
    addProfile,
    getProgress,
    saveProgress,
    getAllProgress,
    toggleMyList,
    getMyList
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
}
