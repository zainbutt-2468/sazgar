import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';
import { useToast } from '../../components/ui/Toast';

export interface AboutScreenProps {
  onBack: () => void;
}

export const AboutScreen: React.FC<AboutScreenProps> = ({ onBack }) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const { showToast } = useToast();

  const isUrdu = language === 'ur';

  const handleOpenWebsite = async () => {
    const url = 'https://sazgar.pk';
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        showToast({
          type: 'info',
          title: isUrdu ? 'ویب سائٹ لنک' : 'Website Link',
          message: url,
        });
      }
    } catch {
      showToast({
        type: 'info',
        title: isUrdu ? 'ویب سائٹ لنک' : 'Website Link',
        message: url,
      });
    }
  };

  const corePillars = [
    {
      id: 'verification',
      title: isUrdu ? 'نادرا بائیومیٹرک اور پس منظر کی سخت تصدیق' : 'NADRA Biometric & Rigorous Vetting',
      description: isUrdu
        ? 'پلیٹ فارم پر شامل ہونے والے ہر کاریگر کے قومی شناختی کارڈ کی نادرا کے ذریعے مکمل تصدیق کی جاتی ہے۔ اس کے علاوہ پولیس کریکٹر ریکارڈ، فنی مہارت کے ٹیسٹ اور ماضی کے کام کا تفصیلی معائنہ کیا جاتا ہے تاکہ گھروں اور دفاتر میں آپ کا مکمل تحفظ یقینی ہو۔'
        : 'Every technician undergoes strict government-backed biometric CNIC verification, police background clearances, and rigorous technical trade evaluations before being certified on our network.',
    },
    {
      id: 'pricing',
      title: isUrdu ? 'پیشگی، منصفانہ اور شفاف قیمتوں کا نظام' : 'Upfront Standardized & Transparent Pricing',
      description: isUrdu
        ? 'سازگار میں کام کے آغاز سے پہلے ہی مکمل تخمینہ اور منصفانہ ریٹس طے ہوتے ہیں۔ کوئی پوشیدہ چارجز، بعد میں ہونے والی تکرار یا من مانے مطالبات ممکن نہیں۔ جو طے پائے وہی حتمی معاوضہ ہے۔'
        : 'Transparent upfront estimates eliminate haggling and unexpected charges. Both customers and workers agree on standardized, fair pricing before any tools are picked up.',
    },
    {
      id: 'dispatch',
      title: isUrdu ? 'تیز ترین 30 منٹ ہنگامی ترسیل' : 'Rapid 30-Minute Emergency Dispatch',
      description: isUrdu
        ? 'پائپ لائن لیکیج، بجلی کا شارٹ سرکٹ، یا سفر کے دوران گاڑی یا موٹر سائیکل کی اچانک خرابی کی صورت میں سازگار کا جغرافیائی الگورتھم 30 منٹ کے اندر قریبی ترین تصدیق شدہ ماہر کو آپ کی لوکیشن پر روانہ کرتا ہے۔'
        : 'When sudden plumbing bursts, power failures, or vehicular breakdowns occur, Sazgar deploys nearest verified technicians to your exact doorstep or roadside within 30 minutes.',
    },
    {
      id: 'guarantee',
      title: isUrdu ? 'سازگار کوالٹی تحفظ اور تسلی بخش وارنٹی' : 'Sazgar Protection & Workmanship Warranty',
      description: isUrdu
        ? 'ہر سروس پر سازگار کی کوالٹی گارنٹی لاگو ہوتی ہے۔ اگر کام تسلی بخش نہ ہو یا مقررہ وقت میں دوبارہ وہی مسئلہ پیش آئے، تو ہیلپ لائن پر اطلاع دینے سے بغیر کسی اضافی فیس کے فوری فالو اپ اور درستگی کی جاتی ہے۔'
        : 'Every job is backed by Sazgar Protection. If the work does not meet professional standards, our warranty coverage provides prompt, complimentary follow-up resolution.',
    },
    {
      id: 'dignity',
      title: isUrdu ? 'ہنرمند کاریگروں کے لیے باوقار روزگار' : 'Dignified Livelihoods for Skilled Trades',
      description: isUrdu
        ? 'سازگار کاریگروں کو روایتی مڈل مین کے استحصال سے آزاد کر کے براہِ راست کسٹمرز سے جوڑتا ہے، جس سے انہیں بروقت محنت کا پورا صلہ، مسلسل کام اور معاشرے میں باوقار مقام حاصل ہوتا ہے۔'
        : 'We remove exploitative intermediaries, empowering blue-collar technicians with continuous job access, transparent earnings, and professional respect across society.',
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#111827' : '#F9FAFB' }]}>
      {/* Top Bar: Symmetrical with back button and centered single line title */}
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
          {isUrdu ? 'سازگار کے بارے میں' : 'About Sazgar'}
        </AppText>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 28 }]}
      >
        {/* Hero Section: Starts directly with Pakistan Headline */}
        <View style={styles.heroSection}>
          <AppText
            variant="h2"
            weight="bold"
            color={isDark ? '#FFFFFF' : '#111827'}
            align={isRTL ? 'right' : 'left'}
            style={styles.heroHeading}
          >
            {isUrdu
              ? 'پاکستان کا سب سے معتبر آن ڈیمانڈ ہوم سروسز نیٹ ورک'
              : "Pakistan's Most Trusted On-Demand Services Network"}
          </AppText>

          <AppText
            variant="bodyMedium"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            align={isRTL ? 'right' : 'left'}
            style={styles.heroTagline}
          >
            {isUrdu
              ? 'گھریلو اور فنی ضروریات کے لیے تصدیق شدہ ماہر کاریگر، مکمل تحفظ اور تسلی بخش معیار کے ساتھ۔'
              : 'Connecting Pakistani households with verified trade technicians, transparent pricing, and guaranteed peace of mind.'}
          </AppText>
        </View>

        {/* Section 1: Detailed Story & Origin */}
        <View style={[styles.sectionHeaderWrap, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
          <AppText
            variant="caption"
            weight="bold"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={[styles.sectionTitle, { textAlign: isRTL ? 'right' : 'left' }]}
          >
            {isUrdu ? 'سازگار کا تفصیلی تعارف اور پس منظر' : 'ABOUT SAZGAR PLATFORM'}
          </AppText>
        </View>

        <View style={styles.storyBlock}>
          <AppText
            variant="bodyLarge"
            color={isDark ? '#E5E7EB' : '#374151'}
            align={isRTL ? 'right' : 'left'}
            style={styles.storyParagraph}
          >
            {isUrdu
              ? 'سازگار پاکستان کا پہلا جدید، مکمل ڈیجیٹل اور خودکار ہوم سروسز ایکو سسٹم ہے، جو روایتی گھریلو اور فنی کاموں کے فرسودہ طریقوں کو بدل رہا ہے۔ برسوں سے پاکستانی خاندانوں کو کسی پلمبر، الیکٹریشن، اے سی ٹیکنیشن یا آٹو مکینک کو بلانے میں شدید مشکلات پیش آتی تھیں—نہ کاریگر کی شناخت و پس منظر کی تصدیق ہوتی تھی، نہ وقت کی پابندی اور نہ ہی قیمتوں اور کام کے معیار پر کوئی بھروسا کیا جا سکتا تھا۔'
              : 'Sazgar was founded to solve a deep-rooted everyday frustration across Pakistani cities: booking dependable, punctual, and vetted trade professionals. For decades, hiring home maintenance or automotive help required word-of-mouth guesswork, uncertain security, and stressful price disputes.'}
          </AppText>

          <AppText
            variant="bodyLarge"
            color={isDark ? '#D1D5DB' : '#4B5563'}
            align={isRTL ? 'right' : 'left'}
            style={[styles.storyParagraph, { marginTop: 12 }]}
          >
            {isUrdu
              ? 'اسی خلا کو ختم کرنے کے لیے سازگار نے جدید ترین ٹیکنالوجی اور سمارٹ لوکیشن نیٹ ورک کا جال بچھایا۔ ہم نے سرکاری بائیومیٹرک تصدیق کو لازمی قرار دیا اور ہر سروس کے لیے شفاف و طے شدہ قیمتوں کا ضابطہ بنایا، تاکہ ہر شہری اپنے گھر یا دفتر کے لیے چند منٹوں میں ایک بااعتماد اور تصدیق شدہ کاریگر باآسانی حاصل کر سکے۔'
              : 'We engineered an on-demand infrastructure integrating precise real-time geolocation with mandatory biometric screening and standardized transparent rates. Today, Sazgar bridges the gap between busy homeowners and skilled technicians, delivering dependable service in minutes.'}
          </AppText>
        </View>

        {/* Section 2: Vision & Mission */}
        <View style={[styles.sectionHeaderWrap, { alignItems: isRTL ? 'flex-end' : 'flex-start', marginTop: 24 }]}>
          <AppText
            variant="caption"
            weight="bold"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={[styles.sectionTitle, { textAlign: isRTL ? 'right' : 'left' }]}
          >
            {isUrdu ? 'ہمارا مشن اور مستقبل کا وژن' : 'OUR MISSION & VISION'}
          </AppText>
        </View>

        <View style={styles.storyBlock}>
          <AppText
            variant="bodyLarge"
            color={isDark ? '#E5E7EB' : '#374151'}
            align={isRTL ? 'right' : 'left'}
            style={styles.storyParagraph}
          >
            {isUrdu
              ? 'ہمارا مشن صرف خدمات کی فراہمی تک محدود نہیں بلکہ پاکستان کی ہنرمند افرادی قوت کی معاشی حالت کو بہتر بنانا ہے۔ ہم اپنے تمام کاریگروں کو پیشہ ورانہ تربیت، اخلاقی رہنمائی اور ڈیجیٹل اوزار فراہم کرتے ہیں تاکہ وہ دیانت داری کے ساتھ عزت اور باوقار روزگار کما سکیں۔'
              : 'Our mission goes beyond technology dispatch: we are elevating Pakistan’s skilled workforce. By equipping technicians with modern tools, customer-service guidelines, and guaranteed fair compensation, we ensure blue-collar professionals earn respectable incomes while treating every customer with integrity.'}
          </AppText>

          <AppText
            variant="bodyLarge"
            color={isDark ? '#D1D5DB' : '#4B5563'}
            align={isRTL ? 'right' : 'left'}
            style={[styles.storyParagraph, { marginTop: 12 }]}
          >
            {isUrdu
              ? 'ہمارا وژن پاکستان کا سب سے بڑا اور سب سے قابلِ اعتماد سروسز پلیٹ فارم بننا ہے، جہاں ہر محلے، گلی اور شہر میں حفاظت، شفافیت اور معیار اولین ترجیح ہو۔'
              : 'Our vision is to remain Pakistan’s premier household standard for service reliability, safety, and operational excellence across every neighborhood nationwide.'}
          </AppText>
        </View>

        {/* Section 3: Core Values / Pillars (Pure text, NO ICONS) */}
        <View style={[styles.sectionHeaderWrap, { alignItems: isRTL ? 'flex-end' : 'flex-start', marginTop: 26 }]}>
          <AppText
            variant="caption"
            weight="bold"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={[styles.sectionTitle, { textAlign: isRTL ? 'right' : 'left' }]}
          >
            {isUrdu ? 'اعتماد اور تحفظ کے بنیادی ستون' : 'PILLARS OF TRUST & SAFETY'}
          </AppText>
        </View>

        <View style={styles.featuresList}>
          {corePillars.map((item, index) => (
            <View key={item.id} style={styles.featureItem}>
              <AppText
                variant="bodyLarge"
                weight="bold"
                color={isDark ? '#FFFFFF' : '#111827'}
                align={isRTL ? 'right' : 'left'}
                style={styles.featureTitle}
              >
                {`${index + 1}. ${item.title}`}
              </AppText>
              <AppText
                variant="bodyMedium"
                color={isDark ? '#9CA3AF' : '#6B7280'}
                align={isRTL ? 'right' : 'left'}
                style={styles.featureDescription}
              >
                {item.description}
              </AppText>
            </View>
          ))}
        </View>

        {/* Section 4: Standout Red Card for Official Website */}
        <View style={styles.redCardWrapper}>
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handleOpenWebsite}
            style={styles.redCard}
          >
            <View style={[styles.redCardBadge, { alignSelf: isRTL ? 'flex-end' : 'flex-start' }]}>
              <AppText
                variant="caption"
                weight="bold"
                color="#FFFFFF"
                style={{ fontSize: 11, letterSpacing: 0.8 }}
              >
                {isUrdu ? 'باضابطہ ویب پورٹل' : 'OFFICIAL WEBSITE'}
              </AppText>
            </View>

            <AppText
              variant="h3"
              weight="bold"
              color="#FFFFFF"
              align={isRTL ? 'right' : 'left'}
              style={styles.redCardTitle}
            >
              {isUrdu ? 'سازگار کی ویب سائٹ ملاحظہ فرمائیں' : 'Visit the Sazgar Website'}
            </AppText>

            <AppText
              variant="bodyMedium"
              color="#FEE2E2"
              align={isRTL ? 'right' : 'left'}
              style={styles.redCardDescription}
            >
              {isUrdu
                ? 'مزید معلومات، سروسز کے تفصیلی جائزے، تصدیقی معلومات اور آن لائن سہولیات کے لیے ہمارا پورٹل وزٹ کریں۔'
                : 'Explore detailed service guides, verified technician credentials, and platform features online.'}
            </AppText>

            {/* White Action Pill Inside Red Card (Button borderRadius: 8) */}
            <View style={styles.whiteActionBtn}>
              <AppText
                variant="bodyLarge"
                weight="bold"
                color="#DC2626"
                align="center"
                style={{ fontSize: 15 }}
                numberOfLines={1}
              >
                www.sazgar.pk
              </AppText>
            </View>
          </TouchableOpacity>
        </View>

        {/* Footer: Pure Text, NO ICONS */}
        <View style={styles.footerContainer}>
          <AppText
            variant="bodyMedium"
            weight="bold"
            color={isDark ? '#E5E7EB' : '#374151'}
            align="center"
          >
            {isUrdu ? 'فخر کے ساتھ پاکستان کے لیے تیار کردہ' : 'Proudly Built for Pakistan'}
          </AppText>

          <AppText
            variant="caption"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            align="center"
            style={{ marginTop: 8 }}
          >
            {isUrdu
              ? 'جملہ حقوق محفوظ ہیں © 2026 سازگار ٹیکنالوجیز (پرائیویٹ) لمیٹڈ'
              : '© 2026 Sazgar Technologies (Pvt) Ltd. All Rights Reserved.'}
          </AppText>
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
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 38,
  },
  scrollContent: {
    paddingTop: 18,
  },
  heroSection: {
    paddingHorizontal: 20,
    paddingBottom: 18,
  },
  heroHeading: {
    fontSize: 21,
    lineHeight: 30,
    marginBottom: 8,
  },
  heroTagline: {
    fontSize: 14.5,
    lineHeight: 22,
  },
  sectionHeaderWrap: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 8,
  },
  sectionTitle: {
    fontSize: 12,
    letterSpacing: 0.8,
  },
  storyBlock: {
    paddingHorizontal: 20,
  },
  storyParagraph: {
    fontSize: 15,
    lineHeight: 25,
  },
  featuresList: {
    paddingHorizontal: 20,
    marginTop: 4,
  },
  featureItem: {
    paddingVertical: 12,
  },
  featureTitle: {
    fontSize: 16,
    lineHeight: 23,
    marginBottom: 5,
  },
  featureDescription: {
    fontSize: 14,
    lineHeight: 22,
  },
  redCardWrapper: {
    paddingHorizontal: 20,
    marginTop: 26,
  },
  redCard: {
    backgroundColor: '#DC2626',
    borderRadius: 14,
    padding: 20,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 14,
    elevation: 6,
  },
  redCardBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 10,
  },
  redCardTitle: {
    fontSize: 18.5,
    lineHeight: 26,
    marginBottom: 6,
  },
  redCardDescription: {
    fontSize: 13.5,
    lineHeight: 20,
    marginBottom: 16,
  },
  whiteActionBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  footerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 34,
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
});

export default AboutScreen;
