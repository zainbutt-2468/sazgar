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

export interface HowItWorksScreenProps {
  onBack: () => void;
  onOpenPostJob?: () => void;
  onOpenProfile?: () => void;
  onOpenSettings?: () => void;
  onOpenSafety?: () => void;
  onOpenHelpCenter?: () => void;
}

export const HowItWorksScreen: React.FC<HowItWorksScreenProps> = ({
  onBack,
  onOpenPostJob,
  onOpenProfile,
  onOpenSettings,
  onOpenSafety,
  onOpenHelpCenter,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const isUrdu = language === 'ur';

  // State to track which accordion section is expanded (default first one open)
  const [expandedSection, setExpandedSection] = useState<string | null>('booking');

  const toggleSection = (id: string) => {
    setExpandedSection((prev) => (prev === id ? null : id));
  };

  const sections = [
    {
      id: 'booking',
      sectionNumber: 1,
      titleUrdu: 'کاریگر بک کرنے کا طریقہ کار',
      titleEn: 'How to Book a Worker',
      subtitleUrdu: 'چند آسان مراحل میں ماہر کاریگر اپنے گھر بلائیں',
      subtitleEn: 'Step-by-step guide to posting a job and hiring an expert',
      actionBtnUrdu: 'کاریگر بک کریں',
      actionBtnEn: 'Book a Worker Now',
      onAction: onOpenPostJob,
      steps: [
        {
          num: 1,
          titleUrdu: 'سروس اور شعبے کا انتخاب',
          titleEn: 'Choose Service & Category',
          descUrdu:
            'ہوم اسکرین یا مینو سے اپنی ضرورت کا شعبہ (جیسے پلمبر، الیکٹریشن، بڑھئی یا اے سی سروس وغیرہ) منتخب کریں۔',
          descEn:
            'Select the required category and service (such as Plumber, Electrician, Carpenter, AC Repair, etc).',
        },
        {
          num: 2,
          titleUrdu: 'مسئلے اور کام کی تفصیل',
          titleEn: 'Describe the Problem',
          descUrdu:
            'اپنا مسئلہ یا کام کی نوعیت واضح لکھیں تاکہ کاریگر کام کو درست سمجھ سکے۔',
          descEn:
            'Clearly explain the issue or repair work needed so technicians can evaluate accurately.',
        },
        {
          num: 3,
          titleUrdu: 'تصویر اور آواز کا پیغام منسلک کرنا',
          titleEn: 'Attach Photos & Voice Note',
          descUrdu:
            'بہتر اور شفاف تخمینے کے لیے کام کی جگہ کی تصویر لگائیں یا اپنی آواز میں پیغام ریکارڈ کریں۔',
          descEn:
            'Take a photo of the damaged area or record a short voice note for accurate estimation.',
        },
        {
          num: 4,
          titleUrdu: 'تاریخ، وقت اور پتہ درج کرنا',
          titleEn: 'Select Date, Time & Address',
          descUrdu:
            'اپنی سہولت کے مطابق تاریخ اور وقت کا انتخاب کریں۔ ساتھ ہی اپنے گھر کا درست پتہ فراہم کریں۔',
          descEn:
            'Choose your preferred service date, convenient time slot, and accurate service address.',
        },
        {
          num: 5,
          titleUrdu: 'درخواست بھیجنا اور پیشکشیں وصول کرنا',
          titleEn: 'Post Job & Receive Offers',
          descUrdu:
            'درخواست بھیجتے ہی قریبی تصدیق شدہ کاریگر آپ کو ریٹس اور پیشکشیں بھیجیں گے۔ آپ کاریگر کی پروفائل اور ریٹنگ دیکھ سکتے ہیں۔',
          descEn:
            'Nearby verified workers send price quotes. Compare their profiles, ratings, and past reviews.',
        },
        {
          num: 6,
          titleUrdu: 'کاریگر سے رابطہ اور تصدیق',
          titleEn: 'Chat or Call to Confirm',
          descUrdu:
            'بہترین کاریگر کا انتخاب کریں اور ایپ میں براہ راست بات چیت یا فون رابطے سے وقت اور کام طے کریں۔',
          descEn:
            'Accept your chosen offer, chat directly in-app or call to confirm booking schedule.',
        },
        {
          num: 7,
          titleUrdu: 'کام کی تکمیل، ادائیگی اور رائے',
          titleEn: 'Completion, Payment & Rating',
          descUrdu:
            'کام تسلی بخش مکمل ہونے پر طے شدہ رقم ادا کریں اور کاریگر کے کام پر اپنے تاثرات اور ستارے درج کریں۔',
          descEn:
            'Inspect completed work, pay the agreed charges, and submit your star rating and feedback.',
        },
      ],
    },
    {
      id: 'profile',
      sectionNumber: 2,
      titleUrdu: 'پروفائل کی ترتیبات',
      titleEn: 'Profile Settings Guide',
      subtitleUrdu: 'نام، موبائل نمبر، شہر، پتہ اور تصویر تبدیل کرنے کا طریقہ',
      subtitleEn: 'Complete guide to changing your name, phone number, and city',
      actionBtnUrdu: 'میری پروفائل کھولیں',
      actionBtnEn: 'View My Profile',
      onAction: onOpenProfile,
      steps: [
        {
          num: 1,
          titleUrdu: 'نام تبدیل کرنا',
          titleEn: 'Change Name',
          descUrdu:
            'سائیڈ مینو سے «میری پروفائل» کھولیں، وہاں پروفائل میں ترمیم کا بٹن دبائیں، اپنا نیا نام درج کریں اور محفوظ کریں۔',
          descEn:
            'Open "My Profile" from the side menu, tap "Edit Profile", enter your new name, and save changes.',
        },
        {
          num: 2,
          titleUrdu: 'موبائل نمبر تبدیل کرنا',
          titleEn: 'Change Phone Number',
          descUrdu:
            'پروفائل یا ترتیبات میں «فون نمبر تبدیل کریں» کا انتخاب کریں۔ نیا موبائل نمبر درج کریں۔ نئے نمبر پر موصول ہونے والا ۴ ہندسوں کا تصدیقی کوڈ درج کر کے تصدیق مکمل کریں۔',
          descEn:
            'Go to Profile > "Change Phone", enter your new mobile number, receive the 4-digit verification code, and confirm to activate.',
        },
        {
          num: 3,
          titleUrdu: 'شہر اور صوبہ تبدیل کرنا',
          titleEn: 'Change City & Province',
          descUrdu:
            'پروفائل میں مقام کے خانے پر کلک کر کے اپنا درست شہر (جیسے لاہور، کراچی، اسلام آباد وغیرہ) اور صوبہ منتخب کریں تاکہ آپ کو قریبی کاریگر مل سکیں۔',
          descEn:
            'Select your accurate city and province in Profile so nearby technicians are correctly matched to your location.',
        },
        {
          num: 4,
          titleUrdu: 'تصویر تبدیل کرنا',
          titleEn: 'Change Profile Picture / Avatar',
          descUrdu:
            'پروفائل پر کیمرے کا نشان دبائیں، اپنی گیلری سے نئی تصویر منتخب کریں یا ایپ کی تصاویر میں سے پسندیدہ تصویر چن کر محفوظ کریں۔',
          descEn:
            'Tap the camera icon on your profile photo to pick an image from your gallery or choose an avatar icon.',
        },
        {
          num: 5,
          titleUrdu: 'کاریگر کا موڈ آن کرنا',
          titleEn: 'Switch to Worker Mode',
          descUrdu:
            'اگر آپ خود ہنر مند ہیں تو سائیڈ مینو سے کاریگر کا موڈ آن کر کے روزانہ کسٹمرز سے کام حاصل کر سکتے ہیں۔',
          descEn:
            'If you are a skilled technician, tap "Worker Mode" in the side menu to start accepting customer job requests.',
        },
        {
          num: 6,
          titleUrdu: 'اکاؤنٹ بند یا ختم کرنا',
          titleEn: 'Delete Account',
          descUrdu:
            'ترتیبات میں جائیں، «اکاؤنٹ ختم کریں» پر کلک کریں اور تصدیق کے بعد اپنا اکاؤنٹ محفوظ طریقے سے بند کریں۔',
          descEn:
            'Navigate to Settings > "Delete Account" to safely deactivate and permanently delete your account data if needed.',
        },
      ],
    },
    {
      id: 'settings',
      sectionNumber: 3,
      titleUrdu: 'ایپ کی ترتیبات',
      titleEn: 'App Settings (Theme & Language)',
      subtitleUrdu: 'ڈسپلے، زبان اور اطلاعات سنبھالنے کا طریقہ',
      subtitleEn: 'How to switch dark mode, language, and notification alerts',
      actionBtnUrdu: 'ترتیبات کھولیں',
      actionBtnEn: 'Open Settings',
      onAction: onOpenSettings,
      steps: [
        {
          num: 1,
          titleUrdu: 'روشنی اور اندھیرے کا انداز',
          titleEn: 'Dark & Light Mode Themes',
          descUrdu:
            'سائیڈ مینو سے «ترتیبات» میں جا کر انداز کا انتخاب کریں۔ آپ رات کے آرام دہ انداز اور دن کے روشن انداز میں فوری تبدیلی کر سکتے ہیں۔',
          descEn:
            'Go to Side Menu > Settings > Theme to switch between eye-friendly Dark Mode and crisp Light Mode.',
        },
        {
          num: 2,
          titleUrdu: 'زبان کی تبدیلی',
          titleEn: 'Language Switch (Urdu & English)',
          descUrdu:
            'ترتیبات میں «زبان» کا انتخاب کریں۔ مکمل ایپ فوری طور پر بغیر کسی وقفے کے اردو یا انگلش میں تبدیل ہو جائے گی۔',
          descEn:
            'Tap Settings > Language to toggle the whole app instantly between Urdu and English with native font rendering.',
        },
        {
          num: 3,
          titleUrdu: 'اطلاعات اور آوازیں',
          titleEn: 'Notification Preferences',
          descUrdu:
            'نئی پیشکشوں، کاریگر کے پیغامات اور آواز کے اشاروں کو اپنی مرضی سے آن یا آف کریں۔',
          descEn:
            'Manage notification alerts, in-app sounds, and promotional reminders according to your preference.',
        },
      ],
    },
    {
      id: 'security',
      sectionNumber: 4,
      titleUrdu: 'حفاظت اور سیکیورٹی',
      titleEn: 'Security, Safety & Support',
      subtitleUrdu: 'تصدیق شدہ کاریگر، ہنگامی رابطے اور مسلسل کسٹمر سروس',
      subtitleEn: 'Verified technician badge, emergency safety, and 24/7 help',
      actionBtnUrdu: 'حفاظتی مرکز دیکھیں',
      actionBtnEn: 'View Safety Center',
      onAction: onOpenSafety,
      steps: [
        {
          num: 1,
          titleUrdu: 'تصدیق شدہ کاریگروں کی شناخت',
          titleEn: 'Verified Worker Identification',
          descUrdu:
            'سازگار کے تمام کاریگر نادرا شناختی کارڈ، سابقہ تجربے اور موبائل تصدیق کے بعد سرٹیفائیڈ بیج حاصل کرتے ہیں۔',
          descEn:
            'Every technician undergoes identity check via CNIC and skill verification before receiving their verified badge.',
        },
        {
          num: 2,
          titleUrdu: 'حفاظتی مرکز اور ہنگامی رابطے',
          titleEn: 'Safety Center & Emergency Helplines',
          descUrdu:
            'سائیڈ مینو سے «حفاظتی مرکز» میں جا کر ہنگامی صورتحال کے لیے پولیس (15) اور ریسکیو (1122) پر براہ راست رابطہ کریں۔',
          descEn:
            'Access emergency hotlines (Rescue 1122, Police 15) and safety guidelines through our Safety Center.',
        },
        {
          num: 3,
          titleUrdu: 'محفوظ پیغامات اور ذاتی رازداری',
          titleEn: 'In-App Communication & Privacy',
          descUrdu:
            'آپ کی ذاتی معلومات اور فون نمبر محفوظ رہتے ہیں۔ تمام بات چیت ایپ کے اندر محفوظ پیغامات کے ذریعے کریں۔',
          descEn:
            'Your personal information is protected. We advise communicating exclusively through secure in-app chat.',
        },
        {
          num: 4,
          titleUrdu: 'مسئلہ درج کروانا اور معاونت',
          titleEn: 'Report Issues & 24/7 Support',
          descUrdu:
            'کسی بھی مسئلے، غیر مناسب رویے یا شکایت پر سائیڈ مینو سے «مسئلہ رپورٹ کریں» یا ہیلپ سینٹر پر رابطہ کریں۔',
          descEn:
            'For any issue or dispute, report it instantly via the Side Menu or connect with our 24/7 support team.',
        },
      ],
    },
  ];

  return (
    <View style={[styles.root, { backgroundColor: isDark ? '#111827' : '#F9FAFB' }]}>
      {/* Standard Clean Top Bar: Only Back Arrow & Title */}
      <View
        style={[
          styles.headerBar,
          {
            paddingTop: insets.top + 8,
            backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
            borderBottomColor: isDark ? '#374151' : '#E5E7EB',
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onBack}
          style={styles.backBtn}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Ionicons
            name={isRTL ? 'arrow-forward' : 'arrow-back'}
            size={22}
            color={isDark ? '#F9FAFB' : '#111827'}
          />
        </TouchableOpacity>

        <AppText
          variant="h3"
          weight="bold"
          color={isDark ? '#FFFFFF' : '#111827'}
          align="center"
          numberOfLines={1}
          style={styles.headerTitle}
        >
          {isUrdu ? 'ایپ کا طریقہ کار' : 'How to Use App'}
        </AppText>

        {/* Right side placeholder to keep title centered */}
        <View style={styles.headerPlaceholder} />
      </View>

      {/* Main Content Scroll */}
      <ScrollView
        contentContainerStyle={[
          styles.scrollBody,
          { paddingBottom: Math.max(insets.bottom + 24, 32) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {sections.map((section) => {
          const isExpanded = expandedSection === section.id;

          return (
            <View
              key={section.id}
              style={[
                styles.sectionCard,
                {
                  backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                  borderColor: isDark ? '#374151' : '#E5E7EB',
                },
              ]}
            >
              {/* Accordion Trigger Header: Only Section Number, Title & Dropdown Arrow */}
              <TouchableOpacity
                activeOpacity={0.75}
                onPress={() => toggleSection(section.id)}
                style={[
                  styles.sectionCardHeader,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
              >
                {/* Section Number Badge (Stays on right in Urdu RTL mode) */}
                <View
                  style={[
                    styles.sectionNumberCircle,
                    {
                      backgroundColor: isDark
                        ? 'rgba(220, 38, 38, 0.2)'
                        : '#FEE2E2',
                    },
                  ]}
                >
                  <AppText
                    variant="bodyMedium"
                    weight="bold"
                    color="#DC2626"
                    style={{ fontSize: 15 }}
                  >
                    {section.sectionNumber}
                  </AppText>
                </View>

                {/* Section Title & Subtitle */}
                <View
                  style={[
                    styles.sectionHeaderInfo,
                    {
                      alignItems: isRTL ? 'flex-end' : 'flex-start',
                      paddingRight: isRTL ? 12 : 0,
                      paddingLeft: isRTL ? 0 : 12,
                    },
                  ]}
                >
                  <AppText
                    variant="bodyLarge"
                    weight="bold"
                    color={isDark ? '#F9FAFB' : '#111827'}
                    style={[
                      styles.sectionTitleText,
                      { textAlign: isRTL ? 'right' : 'left', alignSelf: 'stretch' },
                    ]}
                  >
                    {isUrdu ? section.titleUrdu : section.titleEn}
                  </AppText>

                  <AppText
                    variant="caption"
                    color={isDark ? '#9CA3AF' : '#6B7280'}
                    style={{
                      fontSize: 12,
                      marginTop: 2,
                      textAlign: isRTL ? 'right' : 'left',
                      alignSelf: 'stretch',
                    }}
                  >
                    {isUrdu ? section.subtitleUrdu : section.subtitleEn}
                  </AppText>
                </View>

                {/* The only allowed icon: Dropdown chevron */}
                <View style={styles.expandChevronWrap}>
                  <Ionicons
                    name={isExpanded ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color={isDark ? '#9CA3AF' : '#6B7280'}
                  />
                </View>
              </TouchableOpacity>

              {/* Steps Body when expanded */}
              {isExpanded && (
                <View style={styles.sectionBody}>
                  <View
                    style={[
                      styles.divider,
                      { backgroundColor: isDark ? '#374151' : '#F3F4F6' },
                    ]}
                  />

                  {section.steps.map((st, sIdx) => (
                    <View
                      key={st.num}
                      style={[
                        styles.stepRow,
                        {
                          flexDirection: isRTL ? 'row-reverse' : 'row',
                          borderBottomWidth: sIdx === section.steps.length - 1 ? 0 : 1,
                          borderBottomColor: isDark ? '#374151' : '#F3F4F6',
                        },
                      ]}
                    >
                      {/* Step Number Badge in English digits 1, 2, 3 (On right side in Urdu RTL mode) */}
                      <View
                        style={[
                          styles.stepNumBadge,
                          {
                            backgroundColor: isDark
                              ? 'rgba(220, 38, 38, 0.16)'
                              : '#FEE2E2',
                          },
                        ]}
                      >
                        <AppText
                          variant="bodyMedium"
                          weight="bold"
                          color="#DC2626"
                          style={{ fontSize: 13.5 }}
                        >
                          {st.num}
                        </AppText>
                      </View>

                      <View
                        style={[
                          styles.stepTextCol,
                          {
                            alignItems: isRTL ? 'flex-end' : 'flex-start',
                            paddingRight: isRTL ? 12 : 0,
                            paddingLeft: isRTL ? 0 : 12,
                          },
                        ]}
                      >
                        <AppText
                          variant="bodyMedium"
                          weight="bold"
                          color={isDark ? '#F9FAFB' : '#1F2937'}
                          style={{
                            fontSize: 14,
                            textAlign: isRTL ? 'right' : 'left',
                            marginBottom: 2,
                          }}
                        >
                          {isUrdu ? st.titleUrdu : st.titleEn}
                        </AppText>

                        <AppText
                          variant="bodySmall"
                          color={isDark ? '#9CA3AF' : '#4B5563'}
                          style={{
                            fontSize: 12.5,
                            lineHeight: 18,
                            textAlign: isRTL ? 'right' : 'left',
                          }}
                        >
                          {isUrdu ? st.descUrdu : st.descEn}
                        </AppText>
                      </View>
                    </View>
                  ))}

                  {/* Direct Action Button without any arrow icons */}
                  {section.onAction && (
                    <TouchableOpacity
                      activeOpacity={0.85}
                      onPress={section.onAction}
                      style={styles.actionBtn}
                    >
                      <AppText
                        variant="bodyMedium"
                        weight="bold"
                        color="#FFFFFF"
                        style={{ fontSize: 14 }}
                      >
                        {isUrdu ? section.actionBtnUrdu : section.actionBtnEn}
                      </AppText>
                    </TouchableOpacity>
                  )}
                </View>
              )}
            </View>
          );
        })}

        {/* Bottom "Need More Help?" Button (Navigates to Help Center) */}
        {onOpenHelpCenter && (
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={onOpenHelpCenter}
            style={styles.needHelpBtn}
          >
            <AppText
              variant="bodyLarge"
              weight="bold"
              color="#FFFFFF"
              style={{ fontSize: 16 }}
            >
              {isUrdu ? 'مزید مدد درکار ہے؟' : 'Need More Help?'}
            </AppText>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  headerBar: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    flex: 1,
    textAlign: 'center',
  },
  headerPlaceholder: {
    width: 40,
  },
  scrollBody: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  sectionCard: {
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 14,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionCardHeader: {
    padding: 14,
    alignItems: 'center',
  },
  sectionNumberCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeaderInfo: {
    flex: 1,
  },
  sectionTitleText: {
    fontSize: 15.5,
    lineHeight: 22,
  },
  expandChevronWrap: {
    paddingHorizontal: 4,
  },
  sectionBody: {
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  divider: {
    height: 1,
    marginBottom: 10,
  },
  stepRow: {
    alignItems: 'flex-start',
    paddingVertical: 10,
  },
  stepNumBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepTextCol: {
    flex: 1,
  },
  actionBtn: {
    backgroundColor: '#DC2626',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    alignSelf: 'stretch',
  },
  needHelpBtn: {
    backgroundColor: '#DC2626',
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    marginBottom: 6,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 6,
    elevation: 4,
  },
});

export default HowItWorksScreen;
