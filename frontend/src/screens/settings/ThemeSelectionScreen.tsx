import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, ThemeMode } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';

export interface ThemeSelectionScreenProps {
  onBack: () => void;
}

export const ThemeSelectionScreen: React.FC<ThemeSelectionScreenProps> = ({
  onBack,
}) => {
  const insets = useSafeAreaInsets();
  const { themeMode, setThemeMode, isDark } = useTheme();
  const { language, isRTL } = useLanguage();

  const isUrdu = language === 'ur';

  const themesList: Array<{
    id: ThemeMode;
    label: string;
    icon: any;
  }> = [
    {
      id: 'light',
      label: isUrdu ? 'روشن\u00A0موڈ' : 'Light Mode',
      icon: require('../../../assets/icons/theme-light.png'),
    },
    {
      id: 'dark',
      label: isUrdu ? 'تاریک\u00A0موڈ' : 'Dark Mode',
      icon: require('../../../assets/icons/theme-dark.png'),
    },
    {
      id: 'system',
      label: isUrdu ? 'سسٹم\u00A0موڈ' : 'System Default',
      icon: require('../../../assets/icons/theme-system.png'),
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#111827' : '#F9FAFB' }]}>
      {/* Standard Page Top Bar with Page Title */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + 10,
            backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
            borderBottomColor: isDark ? '#374151' : '#E5E7EB',
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.65}
          onPress={onBack}
          style={styles.openBackButton}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Ionicons
            name={isRTL ? 'arrow-forward' : 'arrow-back'}
            size={24}
            color={isDark ? '#FFFFFF' : '#111827'}
          />
        </TouchableOpacity>

        <AppText
          variant="h3"
          weight="bold"
          color={isDark ? '#FFFFFF' : '#111827'}
          numberOfLines={1}
          align="center"
          style={styles.headerTitle}
        >
          {isUrdu ? 'اندازِ نمائش' : 'Select Theme'}
        </AppText>

        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom: insets.bottom + 30,
          },
        ]}
      >
        {/* Simple Open Theme List without Icons and without Separators */}
        <View style={styles.openList}>
          {themesList.map((item) => {
            const isSelected = themeMode === item.id;

            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.6}
                onPress={() => setThemeMode(item.id)}
                style={[
                  styles.themeRow,
                  {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                  },
                ]}
              >
                <Image
                  source={item.icon}
                  style={[
                    styles.themeIcon,
                    {
                      tintColor: isSelected
                        ? '#DC2626'
                        : isDark
                        ? '#FFFFFF'
                        : '#1F2937',
                    },
                    isRTL ? { marginLeft: 14 } : { marginRight: 14 },
                  ]}
                  resizeMode="contain"
                />
                <AppText
                  variant="bodyLarge"
                  weight={isSelected ? 'bold' : 'medium'}
                  color={
                    isSelected
                      ? '#DC2626'
                      : isDark
                      ? '#FFFFFF'
                      : '#1F2937'
                  }
                  numberOfLines={1}
                  align={isRTL ? 'right' : 'left'}
                  style={[
                    styles.themeText,
                    {
                      textAlign: isRTL ? 'right' : 'left',
                      writingDirection: isRTL ? 'rtl' : 'ltr',
                      flex: 1,
                      marginRight: isRTL ? 0 : 10,
                      marginLeft: isRTL ? 10 : 0,
                    },
                  ]}
                >
                  {item.label}
                </AppText>

                {/* Clean Side Tick/Checkmark */}
                {isSelected && (
                  <Ionicons name="checkmark-sharp" size={20} color="#DC2626" />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  openBackButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    letterSpacing: -0.3,
    flex: 1,
    textAlign: 'center',
  },
  headerPlaceholder: {
    width: 38,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 6,
  },
  openList: {
    width: '100%',
  },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 4,
  },
  themeText: {
    fontSize: 16.5,
    flex: 1,
  },
  themeIcon: {
    width: 25,
    height: 25,
  },
});

export default ThemeSelectionScreen;
