import React, { createContext, useContext, useState, useEffect } from 'react';
import { View, StyleSheet, Modal, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Loader } from '../components/ui/Loader';
import { useTheme } from '../theme/ThemeContext';
import { en } from './en';
import { ur } from './ur';

export type Language = 'en' | 'ur';

export type TranslationDictionary = typeof en;

export interface LanguageContextType {
  language: Language;
  isRTL: boolean;
  isChangingLanguage: boolean;
  t: TranslationDictionary;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANGUAGE_STORAGE_KEY = '@sazgar_user_language';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isDark } = useTheme();
  const [language, setLanguageState] = useState<Language>('en');
  const [isChangingLanguage, setIsChangingLanguage] = useState(false);

  // Load persisted language preference on app startup
  useEffect(() => {
    const loadPersistedLanguage = async () => {
      try {
        const savedLang = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
        if (savedLang === 'en' || savedLang === 'ur') {
          setLanguageState(savedLang);
        }
      } catch (_) {}
    };
    loadPersistedLanguage();
  }, []);

  const persistLanguage = async (newLang: Language) => {
    try {
      await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, newLang);
    } catch (_) {}
  };

  // 2-second full page pure white loader transition when language changes
  const toggleLanguage = () => {
    if (isChangingLanguage) return;
    setIsChangingLanguage(true);
    setTimeout(() => {
      setLanguageState((prev) => {
        const nextLang: Language = prev === 'en' ? 'ur' : 'en';
        persistLanguage(nextLang);
        return nextLang;
      });
      setIsChangingLanguage(false);
    }, 2000);
  };

  const handleSetLanguage = (lang: Language) => {
    if (isChangingLanguage || lang === language) return;
    setIsChangingLanguage(true);
    setTimeout(() => {
      setLanguageState(lang);
      persistLanguage(lang);
      setIsChangingLanguage(false);
    }, 2000);
  };

  const isRTL = language === 'ur';
  const t = language === 'ur' ? (ur as TranslationDictionary) : en;

  return (
    <LanguageContext.Provider
      value={{
        language,
        isRTL,
        isChangingLanguage,
        t,
        toggleLanguage,
        setLanguage: handleSetLanguage,
      }}
    >
      {children}

      {/* Full Page Theme-Aware Loader Transition */}
      <Modal
        visible={isChangingLanguage}
        transparent={false}
        animationType="fade"
        statusBarTranslucent
      >
        <View
          style={[
            styles.fullPageLoader,
            { backgroundColor: isDark ? '#111827' : '#FFFFFF' },
          ]}
        >
          <StatusBar
            barStyle={isDark ? 'light-content' : 'dark-content'}
          />
          <Loader size={56} color="#DC2626" />
        </View>
      </Modal>
    </LanguageContext.Provider>
  );
};

const styles = StyleSheet.create({
  fullPageLoader: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loaderMessage: {
    marginTop: 20,
    letterSpacing: 0.2,
  },
});

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
