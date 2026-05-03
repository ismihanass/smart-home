import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import { Language, User } from './types';

const STORAGE_KEYS = {
  user: 'msts_user',
  theme: 'msts_theme',
  language: 'msts_language',
} as const;

const parseStoredUser = (rawUser: string | null): User | null => {
  if (!rawUser) {
    return null;
  }
  try {
    const parsed = JSON.parse(rawUser);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      typeof parsed.name === 'string' &&
      parsed.name.trim().length > 0 &&
      typeof parsed.email === 'string' &&
      parsed.email.trim().length > 0
    ) {
      return { name: parsed.name, email: parsed.email };
    }
  } catch (error) {
    console.warn('Ignoring invalid stored user session.', error);
  }
  return null;
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const loadState = async () => {
      try {
        const [savedUser, savedTheme, savedLanguage] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.user),
          AsyncStorage.getItem(STORAGE_KEYS.theme),
          AsyncStorage.getItem(STORAGE_KEYS.language),
        ]);

        const userFromStorage = parseStoredUser(savedUser);
        if (userFromStorage) {
          setUser(userFromStorage);
        }
        if (savedTheme === 'dark' || savedTheme === 'light') {
          setIsDarkMode(savedTheme === 'dark');
        }
        if (savedLanguage === 'en' || savedLanguage === 'bs') {
          setLanguage(savedLanguage);
        }
      } finally {
        setLoading(false);
      }
    };

    loadState().catch((error) => {
      console.warn('Failed to load app state.', error);
      setLoading(false);
    });
  }, []);

  const handleLogin = async (name: string, email: string) => {
    const userData = { name, email };
    setUser(userData);
    await AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(userData));
  };

  const handleLogout = async () => {
    setUser(null);
    await AsyncStorage.removeItem(STORAGE_KEYS.user);
  };

  const handleThemeToggle = async () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    await AsyncStorage.setItem(STORAGE_KEYS.theme, newTheme ? 'dark' : 'light');
  };

  const handleLanguageChange = async (nextLanguage: Language) => {
    setLanguage(nextLanguage);
    await AsyncStorage.setItem(STORAGE_KEYS.language, nextLanguage);
  };

  const bgColor = isDarkMode ? '#020617' : '#f8fafc';
  const textColor = isDarkMode ? '#e2e8f0' : '#0f172a';

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={bgColor}
      />
      <SafeAreaView edges={['top', 'left', 'right']} style={[styles.root, { backgroundColor: bgColor }]}>
        <View style={styles.root}>
          {loading ? (
            <View style={styles.loaderWrap}>
              <ActivityIndicator size="large" color={isDarkMode ? '#22d3ee' : '#0891b2'} />
              <Text style={[styles.loaderText, { color: textColor }]}>MSTS Home</Text>
            </View>
          ) : user ? (
            <Dashboard
              user={user}
              onLogout={handleLogout}
              isDarkMode={isDarkMode}
              onToggleTheme={handleThemeToggle}
              language={language}
              onLanguageChange={handleLanguageChange}
            />
          ) : (
            <Login onLogin={handleLogin} isDarkMode={isDarkMode} language={language} />
          )}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  loaderWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  loaderText: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
});

export default App;
