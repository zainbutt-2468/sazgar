import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';
import { CustomToggle } from '../../components/ui/CustomToggle';

export interface NotificationSettingsScreenProps {
  onBack: () => void;
}

export const NotificationSettingsScreen: React.FC<NotificationSettingsScreenProps> = ({
  onBack,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();

  const isUrdu = language === 'ur';

  const [preferences, setPreferences] = useState({
    offersAndBookings: true,
    messages: true,
    jobUpdates: true,
    reviewsAndRatings: true,
    promotionsAndUpdates: true,
  });

  const handleToggle = (key: keyof typeof preferences) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const notificationItems = [
    {
      id: 'offersAndBookings' as const,
      title: isUrdu ? 'پیشکشیں اور آرڈرز' : 'Offers & Bookings',
      description: isUrdu
        ? 'کاریگروں کی جانب سے نئی پیشکشیں اور کام کی تصدیق'
        : 'Worker offers and booking confirmations.',
    },
    {
      id: 'messages' as const,
      title: isUrdu ? 'پیغامات اور چیٹ' : 'Messages',
      description: isUrdu
        ? 'کاریگروں کی طرف سے موصول ہونے والے نئے پیغامات'
        : 'New messages from workers.',
    },
    {
      id: 'jobUpdates' as const,
      title: isUrdu ? 'کام کی تازہ ترین صورتحال' : 'Job Updates',
      description: isUrdu
        ? 'کام کے آغاز، پیشرفت، تکمیل اور منسوخی کی بروقت اطلاع'
        : 'Job progress, completion, and cancellations.',
    },
    {
      id: 'reviewsAndRatings' as const,
      title: isUrdu ? 'رائے اور درجہ بندی' : 'Reviews & Ratings',
      description: isUrdu
        ? 'مکمل ہونے والے کاموں پر رائے اور ستارے دینے کی یاد دہانی'
        : 'Reminders to rate completed jobs.',
    },
    {
      id: 'promotionsAndUpdates' as const,
      title: isUrdu ? 'خصوصی پیشکشیں اور اعلانات' : 'Promotions & Updates',
      description: isUrdu
        ? 'موسمی رعایت، خصوصی بچت اور ایپ کے نئے اعلانات'
        : 'Special offers and app announcements.',
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#111827' : '#F9FAFB' }]}>
      {/* Top Header */}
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
          {isUrdu ? 'اطلاعات کی ترتیبات' : 'Notifications'}
        </AppText>

        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom: insets.bottom + 32,
          },
        ]}
      >
        <View style={styles.openListContainer}>
          {notificationItems.map((item, index) => {
            const isLast = index === notificationItems.length - 1;
            const isChecked = preferences[item.id];

            return (
              <React.Fragment key={item.id}>
                <View
                  style={[
                    styles.notificationRow,
                    {
                      flexDirection: isRTL ? 'row-reverse' : 'row',
                    },
                  ]}
                >
                  {/* Left Text Block (NO ICONS as requested) */}
                  <View
                    style={[
                      styles.textBlock,
                      {
                        alignItems: isRTL ? 'flex-end' : 'flex-start',
                        paddingRight: isRTL ? 0 : 16,
                        paddingLeft: isRTL ? 16 : 0,
                      },
                    ]}
                  >
                    <AppText
                      variant="bodyLarge"
                      weight="bold"
                      color={isDark ? '#FFFFFF' : '#111827'}
                      style={styles.itemTitle}
                    >
                      {item.title}
                    </AppText>
                    <AppText
                      variant="caption"
                      color={isDark ? '#9CA3AF' : '#6B7280'}
                      style={[
                        styles.itemDescription,
                        { textAlign: isRTL ? 'right' : 'left' },
                      ]}
                    >
                      {item.description}
                    </AppText>
                  </View>

                  {/* Custom Toggle Switch */}
                  <View style={styles.toggleWrap}>
                    <CustomToggle
                      checked={isChecked}
                      onChange={() => handleToggle(item.id)}
                    />
                  </View>
                </View>
              </React.Fragment>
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
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  openListContainer: {
    width: '100%',
  },
  notificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
    paddingHorizontal: 8,
  },
  textBlock: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16.5,
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 13.5,
    lineHeight: 19,
  },
  toggleWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default NotificationSettingsScreen;
