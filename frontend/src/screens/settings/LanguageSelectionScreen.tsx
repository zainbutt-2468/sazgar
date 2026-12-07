import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage, Language } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';

export interface LanguageSelectionScreenProps {
  onBack: () => void;
}

export const LanguageSelectionScreen: React.FC<LanguageSelectionScreenProps> = ({
  onBack,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language, setLanguage, isRTL } = useLanguage();

  const isUrdu = language === 'ur';

  const languagesList: Array<{
    id: Language;
    label: string;
  }> = [
    {
      id: 'en',
      label: 'English',
    },
    {
      id: 'ur',
      label: 'اردو',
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
          {isUrdu ? 'زبان کا انتخاب' : 'Select Language'}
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
        {/* Simple Open Language List without Separator */}
        <View style={styles.openList}>
          {languagesList.map((item) => {
            const isSelected = language === item.id;

            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.6}
                onPress={() => setLanguage(item.id)}
                style={[
                  styles.languageRow,
                  {
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                  },
                ]}
              >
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
                    styles.languageText,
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
  languageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 4,
  },
  languageText: {
    fontSize: 16.5,
  },
});

export default LanguageSelectionScreen;
