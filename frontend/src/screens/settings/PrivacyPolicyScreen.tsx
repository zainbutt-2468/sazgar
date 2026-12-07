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

export interface PrivacyPolicyScreenProps {
  onBack: () => void;
}

type PrivacySectionKey =
  | 'personal_info'
  | 'location_data'
  | 'identity_verification'
  | 'data_usage'
  | 'data_security'
  | 'privacy_rights'
  | null;

export const PrivacyPolicyScreen: React.FC<PrivacyPolicyScreenProps> = ({
  onBack,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();

  const isUrdu = language === 'ur';

  const [activeSection, setActiveSection] = useState<PrivacySectionKey>(null);

  const sections = [
    {
      id: 'personal_info' as const,
      title: isUrdu ? 'ذاتی معلومات' : 'Personal Information',
      details: {
        title: isUrdu ? 'ذاتی معلومات کی پالیسی' : 'Personal Information Policy',
        points: [
          {
            heading: isUrdu ? '1. کون سی معلومات جمع کی جاتی ہیں؟' : '1. Information We Collect',
            text: isUrdu
              ? 'اکاؤنٹ بناتے وقت ہم آپ کا پورا نام، تصدیق شدہ موبائل نمبر، شہر اور منتخب کردہ پروفائل تصویر محفوظ کرتے ہیں تاکہ آپ کو محفوظ سروس فراہم کی جا سکے۔'
              : 'When creating an account, we collect your verified mobile phone number, full name, residential city/area, and optional avatar image to facilitate booking and authentic communication.',
          },
          {
            heading: isUrdu ? '2. مقصد اور استعمال' : '2. Purpose of Collection',
            text: isUrdu
              ? 'یہ معلومات صرف اور صرف بکنگ کنفرمیشن، ورکر اور کسٹمر کے باہمی رابطے اور کسٹمر سپورٹ کے لیے استعمال ہوتی ہیں۔'
              : 'Your personal information is strictly used for order fulfillment, dispatch communication, identity protection, and platform support notifications.',
          },
          {
            heading: isUrdu ? '3. ڈیٹا کا محفوظ ذخیرہ' : '3. Data Storage & Privacy',
            text: isUrdu
              ? 'ہم آپ کا ڈیٹا کسی بھی اشتہاری کمپنی یا تیسرے فریق کو فروخت نہیں کرتے۔ ڈیٹا انکرپٹڈ سرورز پر محفوظ رکھا جاتا ہے۔'
              : 'We never sell your phone number or identity to third-party telemarketers or advertisers. All records are securely stored on encrypted servers.',
          },
        ],
      },
    },
    {
      id: 'location_data' as const,
      title: isUrdu ? 'مقام اور پتے کی معلومات' : 'Location Data',
      details: {
        title: isUrdu ? 'مقام اور پتے کی رازداری' : 'Location Data & Privacy',
        points: [
          {
            heading: isUrdu ? '1. لوکیشن کب حاصل کی جاتی ہے؟' : '1. When Location is Accessed',
            text: isUrdu
              ? 'صرف اس وقت جب آپ جاب پوسٹ کر رہے ہوں یا ورکر آپ کے گھر کی طرف آ رہا ہو۔ ہم پس منظر میں غیر ضروری ٹریکنگ نہیں کرتے۔'
              : 'Location is only requested when posting a job or calculating nearest technician availability and real-time arrival estimates.',
          },
          {
            heading: isUrdu ? '2. درستگی اور کنٹرول' : '2. Precision & User Control',
            text: isUrdu
              ? 'آپ کسی بھی وقت اپنے موبائل فون کی سیٹنگز سے لوکیشن کی اجازت بند یا تبدیل کر سکتے ہیں۔'
              : 'You can modify or disable location permissions anytime via your device settings. Manual address entry is also supported.',
          },
          {
            heading: isUrdu ? '3. ورکر کے ساتھ شیئرنگ' : '3. Sharing with Assigned Technicians',
            text: isUrdu
              ? 'آپ کی مکمل لوکیشن صرف اسی ورکر کو نظر آتی ہے جس کی بکنگ آپ قبول کرتے ہیں، اور کام ختم ہونے کے بعد رابطہ ختم ہو جاتا ہے۔'
              : 'Exact address coordinates are only revealed to the explicitly confirmed service worker for that specific job appointment.',
          },
        ],
      },
    },
    {
      id: 'identity_verification' as const,
      title: isUrdu ? 'شناختی تصدیق' : 'Identity Verification',
      details: {
        title: isUrdu ? 'شناختی تصدیق اور تحفظ' : 'Identity Verification Standards',
        points: [
          {
            heading: isUrdu ? '1. نادرا CNIC تصدیق' : '1. NADRA CNIC & KYC Protocols',
            text: isUrdu
              ? 'پلیٹ فارم پر موجود تمام کاریگروں کے شناختی کارڈ کی نادرا کے معیارات کے مطابق تصدیق کی جاتی ہے تاکہ کسٹمرز کے گھر مکمل محفوظ رہیں۔'
              : 'All technicians undergo stringent Know-Your-Customer (KYC) verification using official government-issued CNIC documents prior to onboarding.',
          },
          {
            heading: isUrdu ? '2. دستاویزات کی حفاظت' : '2. Document Vault Security',
            text: isUrdu
              ? 'ورکرز کی جمع کروائی گئی دستاویزات ایک مخصوص محفوظ والٹ میں رکھی جاتی ہیں اور عوامی طور پر ظاہر نہیں کی جاتیں۔'
              : 'Uploaded verification IDs and credentials are held in restricted administrative vaults protected with multi-factor access protocols.',
          },
          {
            heading: isUrdu ? '3. پس منظر کی جانچ' : '3. Continuous Auditing',
            text: isUrdu
              ? 'سازگار باقاعدگی سے ورکرز کے ریکارڈز اور کسٹمر فیڈ بیک کا جائزہ لیتا ہے تاکہ اعتماد اور تحفظ برقرار رہے۔'
              : 'We periodically audit verification status and customer reviews to uphold safety standards across the nationwide network.',
          },
        ],
      },
    },
    {
      id: 'data_usage' as const,
      title: isUrdu ? 'معلومات کا استعمال اور اشتراک' : 'Data Usage & Sharing',
      details: {
        title: isUrdu ? 'معلومات کے استعمال اور اشتراک کے اصول' : 'Data Usage & Sharing Practices',
        points: [
          {
            heading: isUrdu ? '1. جاب کے دوران شیئرنگ' : '1. Essential Service Sharing',
            text: isUrdu
              ? 'صرف جاب کی تکمیل کے لیے ضروری معلومات کسٹمر اور ورکر کے مابین ظاہر کی جاتی ہیں۔'
              : 'Information is shared strictly on a need-to-know basis between customers and selected technicians to facilitate successful work execution.',
          },
          {
            heading: isUrdu ? '2. کوئی تیسرا فریق اشتہار نہیں' : '2. No Third-Party Commercialization',
            text: isUrdu
              ? 'ہم صارفین کا ڈیٹا کسی بھی بیرونی مارکیٹنگ ایجنسی کے ساتھ شیئر نہیں کرتے۔'
              : 'We strictly prohibit selling, renting, or leasing user data to third-party commercial marketing entities.',
          },
          {
            heading: isUrdu ? '3. قانونی تقاضے' : '3. Regulatory & Legal Compliance',
            text: isUrdu
              ? 'صرف مجاز قانونی اداروں کے سرکاری احکامات کے تحت قانون کے مطابق ڈیٹا فراہم کیا جا سکتا ہے۔'
              : 'Data may only be disclosed if required by law, subpoena, or to safeguard personal safety and national legal compliance.',
          },
        ],
      },
    },
    {
      id: 'data_security' as const,
      title: isUrdu ? 'ڈیٹا کا تحفظ' : 'Data Security',
      details: {
        title: isUrdu ? 'تکنیکی سیکیورٹی اقدامات' : 'Technical Data Security Measures',
        points: [
          {
            heading: isUrdu ? '1. جدید ترین انکرپشن' : '1. End-to-End Encryption',
            text: isUrdu
              ? 'ایپ سے سرور تک ہر قسم کی ٹرانزیکشن اور ڈیٹا جدید 256-bit SSL/TLS انکرپشن کے ساتھ محفوظ ہوتا ہے۔'
              : 'All network traffic, tokens, and storage are encrypted using industry-standard TLS 1.3 and AES-256 protocols.',
          },
          {
            heading: isUrdu ? '2. محفوظ لاگ ان' : '2. Secure Authentication',
            text: isUrdu
              ? 'ون ٹائم پاس ورڈ (OTP) کے ذریعے محفوظ لاگ ان یقینی بنایا جاتا ہے تاکہ پاس ورڈ چوری کا کوئی خطرہ نہ ہو۔'
              : 'Authentication is secured via cryptographically generated SMS/OTP tokens preventing unauthorized account hijacking.',
          },
          {
            heading: isUrdu ? '3. مانیٹرنگ اور الرٹس' : '3. 24/7 Threat Monitoring',
            text: isUrdu
              ? 'ہمارے سرورز 24 گھنٹے کسی بھی غیر معمولی سرگرمی پر نظر رکھتے ہیں اور فوری بلاک کرتے ہیں۔'
              : 'Automated vulnerability scanning and intrusion monitoring protect against unauthorized access and anomalies.',
          },
        ],
      },
    },
    {
      id: 'privacy_rights' as const,
      title: isUrdu ? 'صارف کی رازداری کے حقوق' : 'User Privacy Rights',
      details: {
        title: isUrdu ? 'آپ کے حقوق اور اکاؤنٹ ڈیلیشن' : 'Your Privacy Rights & Controls',
        points: [
          {
            heading: isUrdu ? '1. معلومات میں ترمیم کا حق' : '1. Right to Access & Correction',
            text: isUrdu
              ? 'آپ سیٹنگز کے ذریعے اپنا نام، شہر اور پروفائل کی تمام معلومات کسی بھی وقت درست کر سکتے ہیں۔'
              : 'You have full right to review, edit, or update your personal account information directly within the app profile editor.',
          },
          {
            heading: isUrdu ? '2. اکاؤنٹ اور ڈیٹا ڈیلیشن' : '2. Account & Data Deletion',
            text: isUrdu
              ? 'اگر آپ سازگار استعمال بند کرنا چاہتے ہیں، تو کسٹمر سپورٹ کے ذریعے اپنا اکاؤنٹ اور تمام ریکارڈز مستقل ڈیلیٹ کروا سکتے ہیں۔'
              : 'Users may request complete account termination and permanent deletion of associated historical data via 24/7 support.',
          },
          {
            heading: isUrdu ? '3. پرائیویسی سپورٹ' : '3. Privacy Inquiries & Support',
            text: isUrdu
              ? 'پرائیویسی کے متعلق کسی بھی سوال یا تشویش کے لیے ہماری قانونی ٹیم support@sazgar.pk پر ہمہ وقت دستیاب ہے۔'
              : 'For dedicated questions regarding our privacy compliance, contact our privacy officer directly via support@sazgar.pk.',
          },
        ],
      },
    },
  ];

  const selectedData = sections.find((s) => s.id === activeSection);

  // If a specific section is open, show its full detailed content view
  if (selectedData) {
    return (
      <View style={[styles.container, { backgroundColor: isDark ? '#111827' : '#F9FAFB' }]}>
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
            onPress={() => setActiveSection(null)}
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
            {selectedData.title}
          </AppText>

          <View style={styles.headerPlaceholder} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.detailContent, { paddingBottom: insets.bottom + 24 }]}
        >
          <AppText
            variant="bodyLarge"
            weight="bold"
            color="#9333EA"
            style={{ marginBottom: 12, textAlign: isRTL ? 'right' : 'left' }}
          >
            {selectedData.details.title}
          </AppText>

          {selectedData.details.points.map((point, idx) => (
            <View key={idx} style={styles.detailSectionBlock}>
              <AppText
                variant="bodyMedium"
                weight="bold"
                color={isDark ? '#FFFFFF' : '#111827'}
                style={{ marginBottom: 4, textAlign: isRTL ? 'right' : 'left' }}
              >
                {point.heading}
              </AppText>
              <AppText
                variant="bodySmall"
                color={isDark ? '#D1D5DB' : '#4B5563'}
                style={{ lineHeight: 21, textAlign: isRTL ? 'right' : 'left' }}
              >
                {point.text}
              </AppText>
            </View>
          ))}
        </ScrollView>
      </View>
    );
  }

  // Open List view of Privacy Policy categories (No Card Boxes)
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
          {isUrdu ? 'رازداری کی پالیسی' : 'Privacy Policy'}
        </AppText>

        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 20 }]}
      >
        <View style={styles.openListContainer}>
          {sections.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.7}
              onPress={() => setActiveSection(item.id)}
              style={[
                styles.privacyRow,
                {
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                },
              ]}
            >
              <View
                style={[
                  styles.textBlock,
                  {
                    alignItems: isRTL ? 'flex-end' : 'flex-start',
                    paddingRight: isRTL ? 0 : 14,
                    paddingLeft: isRTL ? 14 : 0,
                  },
                ]}
              >
                <AppText
                  variant="bodyLarge"
                  weight="semiBold"
                  color={isDark ? '#FFFFFF' : '#111827'}
                  style={styles.itemTitle}
                >
                  {item.title}
                </AppText>
              </View>

              <Ionicons
                name={isRTL ? 'chevron-back' : 'chevron-forward'}
                size={18}
                color={isDark ? '#6B7280' : '#9CA3AF'}
              />
            </TouchableOpacity>
          ))}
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
  privacyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 8,
  },
  textBlock: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
  },
  detailContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  detailSectionBlock: {
    marginBottom: 18,
  },
});

export default PrivacyPolicyScreen;
