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

export interface TermsAndConditionsScreenProps {
  onBack: () => void;
}

type TermSectionKey = 'general' | 'customer' | 'worker' | null;

export const TermsAndConditionsScreen: React.FC<TermsAndConditionsScreenProps> = ({
  onBack,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();

  const isUrdu = language === 'ur';

  const [activeSection, setActiveSection] = useState<TermSectionKey>(null);

  const sections = [
    {
      id: 'general' as const,
      title: isUrdu ? 'سروس کی شرائط' : 'Terms of Service',
      details: {
        title: isUrdu ? 'شرائط سروس — جنرل قواعد' : 'Terms of Service — General Rules',
        points: [
          {
            heading: isUrdu ? '1. پلیٹ فارم کا کردار' : '1. Platform Role & Agreement',
            text: isUrdu
              ? 'سازگار پلیٹ فارم تصدیق شدہ ہنر مندوں اور گھریلو و کاروباری کسٹمرز کو آپس میں جوڑنے کا باضابطہ ذریعہ فراہم کرتا ہے۔ ایپ استعمال کرتے وقت تمام صارفین دیانت داری اور باہمی احترام کے پابند ہیں۔'
              : 'Sazgar provides an on-demand technology marketplace connecting verified skilled professionals with customers across Pakistan. By accessing our platform, you agree to comply with all operational guidelines and applicable local laws.',
          },
          {
            heading: isUrdu ? '2. باہمی ذمہ داریاں اور ضابطہ اخلاق' : '2. Code of Conduct & Responsibilities',
            text: isUrdu
              ? 'کسٹمرز اور ورکرز دونوں کے لیے ضروری ہے کہ وہ دورانِ کام شفافیت برقرار رکھیں۔ جھوٹے جائزے، دھمکی آمیز رویہ یا نامناسب برتاؤ کی صورت میں اکاؤنٹ مستقل طور پر بند کیا جا سکتا ہے۔'
              : 'Both customers and service providers must maintain professional communication. Abusive language, harassment, discrimination, or fraud will result in permanent suspension of platform access.',
          },
          {
            heading: isUrdu ? '3. حفاظتی رہنما خطوط' : '3. Safety & Fair Usage',
            text: isUrdu
              ? 'تمام سروسز کو پلیٹ فارم کے ذریعے بک کیا جانا ضروری ہے تاکہ سازگار گارنٹی اور تنازعات کے حل کا نظام لاگو ہو سکے۔'
              : 'All jobs and communications must occur within the Sazgar platform to remain eligible for dispute resolution, quality guarantee, and customer support coverage.',
          },
          {
            heading: isUrdu ? '4. شرائط میں تبدیلیاں' : '4. Modifications & Updates',
            text: isUrdu
              ? 'سازگار وقتاً فوقتاً اپنے قوانین اور شرائط کو اپڈیٹ کرنے کا حق محفوظ رکھتا ہے۔ صارفین کو اہم تبدیلیوں پر نوٹیفکیشن بھیجا جائے گا۔'
              : 'Sazgar reserves the right to revise terms periodically. Continued platform use following updates constitutes active acceptance of modified policies.',
          },
        ],
      },
    },
    {
      id: 'customer' as const,
      title: isUrdu ? 'کسٹمر کی شرائط' : 'Customer Terms',
      details: {
        title: isUrdu ? 'کسٹمر کی شرائط و رہنما اصول' : 'Customer Terms & Guidelines',
        points: [
          {
            heading: isUrdu ? '1. جاب پوسٹنگ اور تخمینہ' : '1. Job Posting & Fair Estimations',
            text: isUrdu
              ? 'کسٹمرز جاب پوسٹ کرتے وقت کام کی صحیح نوعیت، تصاویر اور لوکیشن واضح کریں تاکہ ورکرز درست قیمت پیش کر سکیں۔'
              : 'Customers must accurately describe required work, address, and conditions so verified workers can provide fair upfront pricing and timelines.',
          },
          {
            heading: isUrdu ? '2. بکنگ کی تصدیق اور رسائی' : '2. Booking Confirmation & Site Access',
            text: isUrdu
              ? 'ورکر کی آمد پر اسے کام کی جگہ تک محفوظ اور بر وقت رسائی فراہم کرنا کسٹمر کی ذمہ داری ہے۔'
              : 'Customers must ensure a safe and accessible environment for the assigned service technician upon arrival at the scheduled time.',
          },
          {
            heading: isUrdu ? '3. کینسلیشن پالیسی' : '3. Cancellation & Rescheduling',
            text: isUrdu
              ? 'اگر ورکر روانہ ہو چکا ہو یا لوکیشن پر پہنچ چکا ہو، تو آخری وقت پر کینسل کرنے پر دورے کے جائز اخراجات لاگو ہو سکتے ہیں۔'
              : 'Free cancellations are permitted before technician dispatch. Late cancellations after technician arrival may incur nominal inspection/travel fees.',
          },
          {
            heading: isUrdu ? '4. شفاف ادائیگیاں اور گارنٹی' : '4. Payments & Quality Guarantee',
            text: isUrdu
              ? 'کام تسلی بخش مکمل ہونے کے بعد متفقہ رقم ادا کریں۔ کسی بھی شکایت کی صورت میں 24 گھنٹے کے اندر ہیلپ لائن پر اطلاع دیں۔'
              : 'Payment is due upon satisfactory completion of services. Workmanship issues reported within 24 hours qualify for warranty review under Sazgar Protection.',
          },
        ],
      },
    },
    {
      id: 'worker' as const,
      title: isUrdu ? 'کاریگر کی شرائط' : 'Worker Terms',
      details: {
        title: isUrdu ? 'کاریگر اور ہنر مندوں کے قواعد' : 'Worker & Service Partner Terms',
        points: [
          {
            heading: isUrdu ? '1. شناختی تصدیق اور دستاویزات' : '1. CNIC & Background Verification',
            text: isUrdu
              ? 'تمام کاریگروں کے لیے نادرا CNIC اور تصدیقی دستاویزات فراہم کرنا لازمی ہے۔ بغیر تصدیق کے جاب قبول نہیں کی جا سکتی۔'
              : 'Service technicians must maintain valid NADRA CNIC records and verified background checks prior to accepting jobs on the network.',
          },
          {
            heading: isUrdu ? '2. معیارِ سروس اور شفاف ریٹ' : '2. Service Standards & Fair Offers',
            text: isUrdu
              ? 'ورکر اپنے متعلقہ ہنر کے اوزار اور معیاری میٹریل استعمال کرے گا۔ پیشکش میں کوئی پوشیدہ چارجز شامل نہیں ہونے چاہئیں۔'
              : 'Technicians must bring proper tools, provide transparent itemized estimates, and never demand hidden or unagreed fees from clients.',
          },
          {
            heading: isUrdu ? '3. وقت کی پابندی اور تکمیل' : '3. Punctuality & Completion',
            text: isUrdu
              ? 'طے شدہ وقت پر پہنچنا اور کام مکمل ہونے پر کسٹمر کو تسلی کروانا ضروری ہے۔ ایپ میں جاب اسٹیٹس وقت پر اپڈیٹ کریں۔'
              : 'Punctuality is strictly monitored. Workers must confirm completion in-app and request customer sign-off before leaving the worksite.',
          },
          {
            heading: isUrdu ? '4. کسٹمر ڈیٹا کا تحفظ' : '4. Customer Privacy & Discretion',
            text: isUrdu
              ? 'کسٹمر کا فون نمبر یا پتہ کسی غیر متعلقہ مقصد کے لیے استعمال نہیں کیا جا سکتا۔ خلاف ورزی پر قانونی کارروائی ہو سکتی ہے۔'
              : 'Customer contact info and addresses are confidential and strictly for job execution. Retention or off-platform harassment results in immediate termination and legal referral.',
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
            color="#DC2626"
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

  // Open List view of Terms categories (No Card Boxes)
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
          {isUrdu ? 'شرائط و ضوابط' : 'Terms & Conditions'}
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
                styles.termRow,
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
  termRow: {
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

export default TermsAndConditionsScreen;
