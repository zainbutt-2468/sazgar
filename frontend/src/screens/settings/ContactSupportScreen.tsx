import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Linking,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';
import { useToast } from '../../components/ui/Toast';

export interface ContactSupportScreenProps {
  onBack: () => void;
  onNavigateHelpCenter: () => void;
}

export const ContactSupportScreen: React.FC<ContactSupportScreenProps> = ({
  onBack,
  onNavigateHelpCenter,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const { showToast } = useToast();
  const isUrdu = language === 'ur';

  const officialEmail = 'support@sazgar.pk';
  const officialWebsite = 'https://sazgar.pk';
  const officialPhone = '+92 300 1234567';

  const handleOpenEmail = async () => {
    const url = `mailto:${officialEmail}?subject=Sazgar%20Customer%20Support%20Inquiry`;
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        showToast({
          type: 'info',
          title: isUrdu ? 'ای میل ایڈریس' : 'Support Email',
          message: officialEmail,
        });
      }
    } catch {
      showToast({
        type: 'info',
        title: isUrdu ? 'ای میل ایڈریس' : 'Support Email',
        message: officialEmail,
      });
    }
  };

  const handleOpenWebsite = async () => {
    try {
      const supported = await Linking.canOpenURL(officialWebsite);
      if (supported) {
        await Linking.openURL(officialWebsite);
      } else {
        showToast({
          type: 'info',
          title: isUrdu ? 'ویب سائٹ لنک' : 'Official Website',
          message: officialWebsite,
        });
      }
    } catch {
      showToast({
        type: 'info',
        title: isUrdu ? 'ویب سائٹ لنک' : 'Official Website',
        message: officialWebsite,
      });
    }
  };

  const handleOpenPhone = async () => {
    const url = `tel:${officialPhone.replace(/\s+/g, '')}`;
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        showToast({
          type: 'info',
          title: isUrdu ? 'ہیلپ لائن نمبر' : 'Helpline Number',
          message: officialPhone,
        });
      }
    } catch {
      showToast({
        type: 'info',
        title: isUrdu ? 'ہیلپ لائن نمبر' : 'Helpline Number',
        message: officialPhone,
      });
    }
  };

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
          style={styles.backButton}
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
          {isUrdu ? 'رابطہ سپورٹ' : 'Contact Support'}
        </AppText>

        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 24 }]}
      >
        {/* Introduction Section (No top icon, clean tight spacing) */}
        <View style={styles.introContainer}>
          <AppText
            variant="h2"
            weight="bold"
            color={isDark ? '#FFFFFF' : '#111827'}
            style={styles.introHeading}
          >
            {isUrdu ? 'ہم آپ کی مدد کیلئے موجود ہیں' : "We're Here to Help"}
          </AppText>

          <AppText
            variant="bodyMedium"
            weight="regular"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={styles.introDescription}
          >
            {isUrdu
              ? 'اگر آپ کو بکنگ، کاریگر یا کسی سروس کے بارے میں رہنمائی یا مدد درکار ہو، تو ہماری سپورٹ ٹیم سے نیچے دیے گئے ذرائع سے رابطہ کریں۔'
              : 'Have questions, feedback, or need help with a booking? Reach out to the official Sazgar support team through the channels below.'}
          </AppText>
        </View>

        {/* Contact Information Methods (Clean text-only rows, no icons) */}
        <View style={styles.contactList}>
          {/* 1. Official Email Support */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleOpenEmail}
            style={[
              styles.contactCard,
              {
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                borderColor: isDark ? '#374151' : '#E5E7EB',
                flexDirection: isRTL ? 'row-reverse' : 'row',
              },
            ]}
          >
            <View
              style={[
                styles.contactTextWrap,
                { alignItems: isRTL ? 'flex-end' : 'flex-start' },
              ]}
            >
              <AppText
                variant="caption"
                weight="bold"
                color={isDark ? '#9CA3AF' : '#6B7280'}
                style={styles.contactLabel}
              >
                {isUrdu ? 'ای میل سپورٹ' : 'EMAIL SUPPORT'}
              </AppText>
              <AppText
                variant="bodyLarge"
                weight="bold"
                color={isDark ? '#FFFFFF' : '#111827'}
                style={{ fontSize: 15 }}
              >
                {officialEmail}
              </AppText>
              <AppText
                variant="caption"
                color={isDark ? '#9CA3AF' : '#6B7280'}
                style={{ marginTop: 2 }}
              >
                {isUrdu ? 'عام طور پر 2 گھنٹوں میں جواب دیا جاتا ہے' : 'Typically replies within 2 hours'}
              </AppText>
            </View>

            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={18}
              color={isDark ? '#6B7280' : '#9CA3AF'}
            />
          </TouchableOpacity>

          {/* 2. Official Website */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleOpenWebsite}
            style={[
              styles.contactCard,
              {
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                borderColor: isDark ? '#374151' : '#E5E7EB',
                flexDirection: isRTL ? 'row-reverse' : 'row',
              },
            ]}
          >
            <View
              style={[
                styles.contactTextWrap,
                { alignItems: isRTL ? 'flex-end' : 'flex-start' },
              ]}
            >
              <AppText
                variant="caption"
                weight="bold"
                color={isDark ? '#9CA3AF' : '#6B7280'}
                style={styles.contactLabel}
              >
                {isUrdu ? 'سرکاری ویب سائٹ' : 'OFFICIAL WEBSITE'}
              </AppText>
              <AppText
                variant="bodyLarge"
                weight="bold"
                color={isDark ? '#FFFFFF' : '#111827'}
                style={{ fontSize: 15 }}
              >
                {officialWebsite}
              </AppText>
              <AppText
                variant="caption"
                color={isDark ? '#9CA3AF' : '#6B7280'}
                style={{ marginTop: 2 }}
              >
                {isUrdu ? 'پلیٹ فارم اور سروسز کی معلومات' : 'Learn more about platform & services'}
              </AppText>
            </View>

            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={18}
              color={isDark ? '#6B7280' : '#9CA3AF'}
            />
          </TouchableOpacity>

          {/* 3. Direct Helpline */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleOpenPhone}
            style={[
              styles.contactCard,
              {
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                borderColor: isDark ? '#374151' : '#E5E7EB',
                flexDirection: isRTL ? 'row-reverse' : 'row',
              },
            ]}
          >
            <View
              style={[
                styles.contactTextWrap,
                { alignItems: isRTL ? 'flex-end' : 'flex-start' },
              ]}
            >
              <AppText
                variant="caption"
                weight="bold"
                color={isDark ? '#9CA3AF' : '#6B7280'}
                style={styles.contactLabel}
              >
                {isUrdu ? '24/7 ہیلپ لائن' : '24/7 HELPLINE'}
              </AppText>
              <AppText
                variant="bodyLarge"
                weight="bold"
                color={isDark ? '#FFFFFF' : '#111827'}
                style={{ fontSize: 15 }}
              >
                {officialPhone}
              </AppText>
              <AppText
                variant="caption"
                color={isDark ? '#9CA3AF' : '#6B7280'}
                style={{ marginTop: 2 }}
              >
                {isUrdu ? 'فوری فون یا واٹس ایپ رہنمائی' : 'Direct phone & WhatsApp assistance'}
              </AppText>
            </View>

            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={18}
              color={isDark ? '#6B7280' : '#9CA3AF'}
            />
          </TouchableOpacity>
        </View>

        {/* Need More Help Section */}
        <View
          style={[
            styles.needHelpSection,
            {
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              borderColor: isDark ? '#374151' : '#E5E7EB',
              alignItems: isRTL ? 'flex-end' : 'flex-start',
            },
          ]}
        >
          <AppText
            variant="h3"
            weight="bold"
            color={isDark ? '#FFFFFF' : '#111827'}
            style={styles.needHelpTitle}
          >
            {isUrdu ? 'مزید رہنمائی درکار ہے؟' : 'Need More Help?'}
          </AppText>

          <AppText
            variant="bodyMedium"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={[
              styles.needHelpDesc,
              { textAlign: isRTL ? 'right' : 'left' },
            ]}
          >
            {isUrdu
              ? 'اکثر پوچھے جانے والے سوالات کے تفصیلی جوابات حاصل کریں اور سازگار کے استعمال کے بارے میں مزید جانیں۔'
              : 'Find answers to frequently asked questions and learn more about using Sazgar.'}
          </AppText>

          {/* Visit Help Center Button */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onNavigateHelpCenter}
            style={styles.helpCenterButton}
          >
            <View
              style={[
                styles.helpCenterBtnContent,
                { flexDirection: isRTL ? 'row-reverse' : 'row' },
              ]}
            >
              <Image
                source={require('../../../assets/icons/help-center.png')}
                style={[
                  styles.btnHelpIcon,
                  { tintColor: '#FFFFFF' },
                  isRTL ? { marginLeft: 8 } : { marginRight: 8 },
                ]}
                resizeMode="contain"
              />
              <AppText
                variant="bodyLarge"
                weight="bold"
                color="#FFFFFF"
                style={styles.btnHelpText}
                numberOfLines={1}
              >
                {isUrdu ? 'ہیلپ سینٹر ملاحظہ کریں' : 'Visit Help Center'}
              </AppText>
            </View>
          </TouchableOpacity>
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
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  introContainer: {
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  btnHelpIcon: {
    width: 18,
    height: 18,
  },
  btnHelpText: {
    fontSize: 15,
    lineHeight: 20,
  },
  introHeading: {
    fontSize: 22,
    lineHeight: 28,
    textAlign: 'center',
    marginBottom: 6,
  },
  introDescription: {
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
    maxWidth: 340,
  },
  contactList: {
    gap: 12,
    marginBottom: 24,
  },
  contactCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    alignItems: 'center',
  },
  contactIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactTextWrap: {
    flex: 1,
    marginHorizontal: 14,
  },
  contactLabel: {
    fontSize: 11,
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  needHelpSection: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 20,
  },
  needHelpTitle: {
    fontSize: 18,
    marginBottom: 6,
  },
  needHelpDesc: {
    fontSize: 13.5,
    lineHeight: 20,
    marginBottom: 16,
  },
  helpCenterButton: {
    width: '100%',
    height: 48,
    borderRadius: 8,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  helpCenterBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ContactSupportScreen;
