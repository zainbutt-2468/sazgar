import React from 'react';
import {
  Modal,
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from './Text';
import { Button } from './Button';
import { fontFamilies } from '../../theme/typography';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';

export type LegalDocType = 'terms' | 'privacy' | null;

export interface LegalModalProps {
  type: LegalDocType;
  visible: boolean;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  type,
  visible,
  onClose,
}) => {
  const { colors, isDark } = useTheme();
  const { language } = useLanguage();
  const insets = useSafeAreaInsets();

  if (!type) return null;

  const isTerms = type === 'terms';
  const isEn = language === 'en';

  const title = isTerms
    ? isEn
      ? 'Terms of Service'
      : 'شرائط و ضوابط'
    : isEn
    ? 'Privacy Policy'
    : 'پرائیویسی پالیسی';

  const lastUpdated = isEn
    ? 'Last updated: October 2026'
    : 'آخری تجدید: اکتوبر ۲۰۲۶';

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View
          style={[
            styles.modalCard,
            {
              backgroundColor: isDark ? colors.surface : '#FFFFFF',
              paddingTop: 18,
              paddingBottom: Platform.OS === 'ios' ? Math.max(insets.bottom, 8) : 8,
            },
          ]}
        >
          {/* Header */}
          <View
            style={[
              styles.header,
              { borderBottomColor: isDark ? colors.border : '#E5E7EB' },
            ]}
          >
            <View style={{ flex: 1 }}>
              <AppText
                variant="h2"
                weight="bold"
                color={colors.primary}
                style={styles.headerTitle}
              >
                {title}
              </AppText>
              <AppText
                variant="caption"
                weight="regular"
                color={isDark ? '#9CA3AF' : '#6B7280'}
              >
                {lastUpdated}
              </AppText>
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onClose}
              style={[
                styles.closeBtn,
                { backgroundColor: isDark ? '#374151' : '#F3F4F6' },
              ]}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            >
              <Ionicons
                name="close"
                size={22}
                color={isDark ? '#F9FAFB' : '#1F2937'}
              />
            </TouchableOpacity>
          </View>

          {/* Scrollable Legal Content */}
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {isTerms ? (
              isEn ? (
                <View style={styles.textSection}>
                  <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                    1. Welcome & Platform Scope
                  </AppText>
                  <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                    Sazgar is Pakistan's premier on-demand digital network connecting verified skilled craftspeople (electricians, plumbers, carpenters, HVAC technicians, painters, and mechanics) with household and commercial clients. By registering, browsing, or using our mobile application, you enter into a legally binding agreement with Sazgar Technologies (Pvt.) Ltd.
                  </AppText>

                  <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                    2. User Eligibility & Account Security
                  </AppText>
                  <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                    Users must be at least 18 years of age and hold an active Pakistani mobile number (+92). Every account requires two-factor One-Time Password (OTP) verification. You are strictly responsible for preserving the confidentiality of your session and devices. Any actions performed via your phone number will be attributed to your registered profile.
                  </AppText>

                  <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                    3. Service Bookings & Upfront Pricing
                  </AppText>
                  <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                    All service requests provide upfront inspection estimates. Workers are required to inspect the job site and present clear labor and material costs before initiating repairs. Once agreed, neither party may arbitrarily alter payment rates without mutual written consent.
                  </AppText>

                  <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                    4. Payments, Invoicing & Receipts
                  </AppText>
                  <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                    Payments may be fulfilled via Cash on Completion, direct mobile wallet (JazzCash, EasyPaisa, Nayapay), or supported bank transfers. Customers are entitled to a digital receipt directly in the Sazgar app upon successful task completion. Sazgar charges no hidden surcharges.
                  </AppText>

                  <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                    5. Cancellations & Rescheduling Policy
                  </AppText>
                  <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                    Customers may cancel or reschedule any booking free of charge up to 30 minutes before the worker's scheduled arrival. If a worker has already arrived at your verified premises, a nominal visit/inspection fee (Rs. 200 - 350) may apply to compensate their travel.
                  </AppText>

                  <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                    6. Worker Vetting & Quality Guarantee
                  </AppText>
                  <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                    Every registered technician undergoes Nadra CNIC identity verification, criminal background review, and technical skill screening. Sazgar offers a 7-day workmanship satisfaction warranty on qualified repair tasks, ensuring customer peace of mind.
                  </AppText>

                  <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                    7. Community Standards, Safety & Code of Conduct
                  </AppText>
                  <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                    We enforce a zero-tolerance policy against abusive language, harassment, discrimination, or fraud. Sazgar reserves the immediate right to permanently ban offending accounts and report severe misconduct to law enforcement authorities.
                  </AppText>

                  <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                    8. Limitation of Liability & Dispute Resolution
                  </AppText>
                  <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                    In the rare event of service dissatisfaction, our dedicated Dispute Resolution Team investigates complaints within 24 hours. Sazgar facilitates reasonable mediation and repairs to guarantee fair outcomes for both customers and service providers.
                  </AppText>
                </View>
              ) : (
                <View style={styles.textSection}>
                  <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                    ۱. سازگار کا تعارف اور دائرہ کار
                  </AppText>
                  <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                    سازگار پاکستان کا معروف ڈیجیٹل نیٹ ورک ہے جو تصدیق شدہ ماہر کاریگروں (الیکٹریشن، پلمبر، کارپینٹر، اے سی ٹیکنیشن اور مکینک) کو صارفین سے براہ راست جوڑتا ہے۔ ایپ استعمال کر کے آپ سازگار کی قانونی شرائط کی پابندی کے پابند ہیں۔
                  </AppText>

                  <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                    ۲. اکاؤنٹ رجسٹریشن اور سیکیورٹی
                  </AppText>
                  <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                    صارف کی عمر کم از کم ۱۸ سال اور فعال پاکستانی موبائل نمبر ہونا ضروری ہے۔ لاگ ان کے لیے ون ٹائم پاس ورڈ (OTP) سے تصدیق لازمی ہے۔ اپنے اکاؤنٹ کی رازداری اور لاگ ان تفصیلات کے تحفظ کی مکمل ذمہ داری صارف پر عائد ہوتی ہے۔
                  </AppText>

                  <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                    ۳. خدمات کی بکنگ اور شفاف ریٹس
                  </AppText>
                  <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                    تمام سروسز میں کام کے آغاز سے قبل کاریگر وزٹ کر کے کام کا تخمینہ اور میٹریل کا خرچہ واضح کرتا ہے۔ باہمی رضامندی کے بغیر طے شدہ ریٹ میں کوئی تبدیلی ممکن نہیں۔
                  </AppText>

                  <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                    ۴. ادائیگی کے طریقے اور رسید
                  </AppText>
                  <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                    ادائیگی کیش (کام مکمل ہونے پر)، جاز کیش، ایزی پیسہ یا بینک ٹرانسفر کے ذریعے کی جا سکتی ہے۔ ہر بکنگ کی ڈیجیٹل رسید ایپ میں دستیاب ہوتی ہے۔ کوئی پوشیدہ چارجز وصول نہیں کیے جاتے۔
                  </AppText>

                  <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                    ۵. منسوخی اور وقت کی تبدیلی
                  </AppText>
                  <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                    کاریگر کی آمد سے ۳۰ منٹ قبل تک بکنگ بلا معاوضہ منسوخ یا تبدیل کی جا سکتی ہے۔ اگر کاریگر جائے وقوعہ پر پہنچ چکا ہو تو معمولی وزٹ فیس لاگو ہو سکتی ہے۔
                  </AppText>

                  <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                    ۶. کاریگروں کی نادرا تصدیق اور وارنٹی
                  </AppText>
                  <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                    تمام کاریگروں کی نادرا شناختی کارڈ اور پیشہ ورانہ مہارت کی جانچ کی جاتی ہے۔ زیادہ تر ریپئر کے کاموں پر سازگار ۷ دن کی کوالٹی وارنٹی فراہم کرتا ہے۔
                  </AppText>

                  <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                    ۷. تحفظ اور باہمی ضابطہ اخلاق
                  </AppText>
                  <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                    نامناسب رویے، دھوکہ دہی یا بداخلاقی کی صورت میں اکاؤنٹ فوری طور پر بلاک کر دیا جاتا ہے اور قانونی کارروائی کی جا سکتی ہے۔
                  </AppText>
                </View>
              )
            ) : isEn ? (
              <View style={styles.textSection}>
                <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                  1. Information We Collect
                </AppText>
                <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                  We collect your verified mobile phone number for secure cryptographic OTP authentication, your precise or general GPS service location to assign the closest certified craftsperson, and profile details you provide (name, service address, preferred language).
                </AppText>

                <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                  2. Purpose & Processing of Your Data
                </AppText>
                <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                  Your data is strictly utilized to dispatch nearest technicians, facilitate in-app communication, issue transparent digital receipts, protect both parties through safety logs, and continuously optimize platform response times.
                </AppText>

                <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                  3. Location Services & Device Permissions
                </AppText>
                <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                  Location access is only accessed while the app is actively in use or when placing a service booking. We do not track your location in the background when no active order is open. You may adjust permission settings in your device at any time.
                </AppText>

                <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                  4. Zero Data Selling & Third-Party Protection
                </AppText>
                <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                  Sazgar does not and will never sell, rent, or trade your personal information to third-party advertisers. Data is solely shared with assigned workers strictly for the purpose of completing your confirmed booking.
                </AppText>

                <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                  5. Bank-Grade Encryption & Storage
                </AppText>
                <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                  All network communication is protected via TLS 1.3 encryption. Your data is stored on secure, monitored cloud infrastructure with stringent access controls and audit logging.
                </AppText>

                <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                  6. User Rights & Account Deletion
                </AppText>
                <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                  You hold full control over your personal data. You may inspect your records, update your preferences, or permanently delete your account and associated history directly via Customer Support.
                </AppText>

                <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                  7. Grievance Redressal & Contact
                </AppText>
                <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                  If you have any questions or privacy concerns, contact our Data Privacy Office at support@sazgar.pk or reach our helpline directly.
                </AppText>
              </View>
            ) : (
              <View style={styles.textSection}>
                <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                  ۱. جمع کی جانے والی معلومات
                </AppText>
                <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                  ہم او ٹی پی لاگ ان کے لیے آپ کا موبائل نمبر، قریب ترین کاریگر بھیجنے کے لیے لوکیشن، اور نام و پتہ محفوظ کرتے ہیں۔
                </AppText>

                <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                  ۲. معلومات کا جائز استعمال
                </AppText>
                <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                  آپ کا ڈیٹا صرف بکنگ کی بروقت تکمیل، کاریگر سے رابطے، ڈیجیٹل رسید جاری کرنے اور سروس کے معیار کو بہتر بنانے کے لیے استعمال ہوتا ہے۔
                </AppText>

                <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                  ۳. لوکیشن اور موبائل پرمیشنز
                </AppText>
                <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                  لوکیشن صرف بکنگ کے دوران سروس ایڈریس کی درستگی کے لیے استعمال ہوتی ہے۔ ایپ بیک گراؤنڈ میں آپ کی بغیر ضرورت ٹریکنگ نہیں کرتی۔
                </AppText>

                <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                  ۴. رازداری کی مکمل ضمانت
                </AppText>
                <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                  سازگار آپ کی معلومات کسی بھی بیرونی کمپنی یا اشتہاری ادارے کو کبھی فروخت نہیں کرتا۔ صرف مخصوص کاریگر کو ایڈریس شیئر کیا جاتا ہے۔
                </AppText>

                <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                  ۵. جدید سیکیورٹی اور انکرپشن
                </AppText>
                <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                  تمام ڈیٹا محفوظ انکرپٹڈ سرورز پر رکھا جاتا ہے تاکہ ہر قسم کی سائبر سیکیورٹی خطرات سے محفوظ رہے۔
                </AppText>

                <AppText variant="bodySmall" weight="bold" color={isDark ? '#F3F4F6' : '#111827'} style={styles.sectionHeading}>
                  ۶. اکاؤنٹ ڈیلیٹ اور کسٹمر سپورٹ
                </AppText>
                <AppText variant="bodyMedium" color={isDark ? '#D1D5DB' : '#4B5563'} style={styles.paragraph}>
                  صارفین کسی بھی وقت اپنا ڈیٹا یا اکاؤنٹ مکمل ڈیلیٹ کروانے کے لیے سازگار کسٹمر ہیلپ لائن (support@sazgar.pk) پر رابطہ کر سکتے ہیں۔
                </AppText>
              </View>
            )}
          </ScrollView>

          {/* Bottom Action Button - positioned closer to the bottom */}
          <View style={styles.footer}>
            <Button
              title={isEn ? 'I Understand' : 'سمجھ گیا'}
              variant="primary"
              size="md"
              onPress={onClose}
              fullWidth
              style={styles.confirmBtn}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: '84%',
    maxHeight: '88%',
    paddingHorizontal: 22,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 20,
    marginBottom: 2,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 12,
    paddingBottom: 6,
  },
  textSection: {
    gap: 3,
  },
  sectionHeading: {
    fontSize: 13.5,
    lineHeight: 19,
    fontFamily: fontFamilies.bold,
    marginTop: 6,
    marginBottom: 2,
  },
  paragraph: {
    fontSize: 12,
    lineHeight: 18,
    fontFamily: fontFamilies.regular,
    marginBottom: 10,
  },
  footer: {
    paddingTop: 6,
    paddingBottom: 0,
  },
  confirmBtn: {
    height: 48,
    borderRadius: 8,
  },
});
