import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
  Platform,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../components/ui/Toast';

export interface SafetyScreenProps {
  onBack: () => void;
}

interface SafetyService {
  id: string;
  number: string;
  title: string;
  titleUr: string;
  subtitle: string;
  subtitleUr: string;
}

export const SafetyScreen: React.FC<SafetyScreenProps> = ({ onBack }) => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const { showToast } = useToast();

  const isUrdu = language === 'ur';
  const isTablet = width > 550;
  const horizontalPadding = isTablet ? 28 : 16;

  // Essential Services (Motorway removed per user request)
  const safetyServices: SafetyService[] = [
    {
      id: 'police',
      number: '15',
      title: 'Police',
      titleUr: 'پولیس',
      subtitle: 'Law enforcement & security assistance',
      subtitleUr: 'امن و امان اور سیکیورٹی کی فوری مدد',
    },
    {
      id: 'rescue1122',
      number: '1122',
      title: 'Rescue 1122 & Ambulance',
      titleUr: 'ریسکیو 1122 اور ایمبولینس',
      subtitle: 'Emergency medical response & patient rescue',
      subtitleUr: 'طبی ہنگامی صورتحال، حادثات اور ایمبولینس سروس',
    },
    {
      id: 'firebrigade',
      number: '16',
      title: 'Fire Brigade',
      titleUr: 'فائر بریگیڈ',
      subtitle: 'Fire outbreak & hazardous emergency control',
      subtitleUr: 'آگ لگنے اور حادثات کی صورت میں فوری مدد',
    },
    {
      id: 'edhi',
      number: '115',
      title: 'Edhi Ambulance',
      titleUr: 'ایدھی ایمبولینس',
      subtitle: '24/7 nationwide medical transport & relief',
      subtitleUr: 'ملک گیر 24 گھنٹے ایمبولینس سروس اور ریلیف',
    },
    {
      id: 'women',
      number: '1043',
      title: 'Women Protection Helpline',
      titleUr: 'خواتین تحفظ ہیلپ لائن',
      subtitle: 'Support helpline for women safety & protection',
      subtitleUr: 'خواتین کے تحفظ اور ہراسانی کی ہیلپ لائن',
    },
  ];

  const handleCall = async (number: string, title: string) => {
    const url = `tel:${number}`;
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        showToast({
          type: 'info',
          title: isUrdu ? 'ہیلپ لائن نمبر' : 'Helpline Dial',
          message: isUrdu
            ? `${title}: براہِ کرم ڈائل کریں ${number}`
            : `Please dial ${number} on your phone for ${title}`,
        });
      }
    } catch (_) {
      showToast({
        type: 'info',
        title: isUrdu ? 'ہیلپ لائن نمبر' : 'Helpline Dial',
        message: isUrdu
          ? `${title}: براہِ کرم ڈائل کریں ${number}`
          : `Please dial ${number} on your phone for ${title}`,
      });
    }
  };

  const handleSazgarHelpline = () => {
    handleCall('+923001234567', isUrdu ? 'سازگار ہیلپ لائن' : 'Sazgar Helpline');
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#111827' : '#F9FAFB' }]}>
      {/* Top Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + (Platform.OS === 'ios' ? 8 : 12),
            backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
            borderBottomColor: isDark ? '#374151' : '#E5E7EB',
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.65}
          onPress={onBack}
          style={styles.headerBtn}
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
          {isUrdu ? 'تحفظ سینٹر' : 'Safety Center'}
        </AppText>

        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: horizontalPadding,
            paddingBottom: insets.bottom + 24,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Peaceful, Reassuring Safety Headline (Page starts directly with heading) */}
        <View
          style={[
            styles.reassuringSection,
            { alignItems: isRTL ? 'flex-end' : 'flex-start' },
          ]}
        >
          <AppText
            variant="h2"
            weight="bold"
            color={isDark ? '#FFFFFF' : '#111827'}
            style={{ fontSize: 20, textAlign: isRTL ? 'right' : 'left' }}
          >
            {isUrdu ? 'آپ کا تحفظ، ہماری اولین ترجیح' : 'Your Safety, Our Priority'}
          </AppText>
          <AppText
            variant="bodyMedium"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={{
              marginTop: 4,
              textAlign: isRTL ? 'right' : 'left',
              lineHeight: 20,
            }}
          >
            {isUrdu
              ? 'کسی بھی ہنگامی یا غیر متوقع ضرورت کی صورت میں اہم ہیلپ لائنز سے باآسانی رابطہ کریں۔'
              : 'Quick, reliable access to essential emergency and support helplines whenever you need them.'}
          </AppText>
        </View>

        {/* Section Title */}
        <View style={[styles.sectionHeaderWrap, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
          <AppText
            variant="caption"
            weight="bold"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={[styles.sectionTitle, { textAlign: isRTL ? 'right' : 'left' }]}
          >
            {isUrdu ? 'اہم ہیلپ لائنز' : 'ESSENTIAL HELPLINES'}
          </AppText>
        </View>

        {/* Services Cards List (Clean, NO icons with numbers, Button component used) */}
        <View style={styles.cardsList}>
          {safetyServices.map((service) => {
            const cardBg = isDark ? '#1F2937' : '#FFFFFF';
            const serviceTitle = isUrdu ? service.titleUr : service.title;
            const buttonTitle = isUrdu ? `${service.number} پر کال کریں` : `Call ${service.number}`;

            return (
              <View
                key={service.id}
                style={[
                  styles.serviceCard,
                  {
                    backgroundColor: cardBg,
                    borderColor: isDark ? '#374151' : '#E5E7EB',
                  },
                ]}
              >
                {/* Meta info without icons */}
                <View
                  style={[
                    styles.serviceMetaWrap,
                    { alignItems: isRTL ? 'flex-end' : 'flex-start' },
                  ]}
                >
                  <AppText
                    variant="bodyLarge"
                    weight="bold"
                    color={isDark ? '#FFFFFF' : '#111827'}
                    style={{ fontSize: 16.5, textAlign: isRTL ? 'right' : 'left' }}
                  >
                    {serviceTitle}
                  </AppText>

                  <AppText
                    variant="bodySmall"
                    color={isDark ? '#9CA3AF' : '#6B7280'}
                    style={{
                      marginTop: 3,
                      marginBottom: 12,
                      textAlign: isRTL ? 'right' : 'left',
                      lineHeight: 18,
                    }}
                  >
                    {isUrdu ? service.subtitleUr : service.subtitle}
                  </AppText>
                </View>

                {/* Using App's Standard Button Component */}
                <Button
                  title={buttonTitle}
                  variant="primary"
                  size="md"
                  fullWidth
                  onPress={() => handleCall(service.number, serviceTitle)}
                  style={{
                    height: 46,
                    borderRadius: 8,
                    backgroundColor: '#DC2626',
                  }}
                  textStyle={{
                    fontWeight: 'bold',
                    fontSize: 15,
                  }}
                />
              </View>
            );
          })}
        </View>

        {/* Bottom Sazgar Customer Support Card */}
        <View style={[styles.sectionHeaderWrap, { alignItems: isRTL ? 'flex-end' : 'flex-start', marginTop: 14 }]}>
          <AppText
            variant="caption"
            weight="bold"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={[styles.sectionTitle, { textAlign: isRTL ? 'right' : 'left' }]}
          >
            {isUrdu ? 'سازگار کسٹمر سپورٹ' : 'SAZGAR CUSTOMER SUPPORT'}
          </AppText>
        </View>

        <View
          style={[
            styles.sazgarCard,
            {
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              borderColor: isDark ? '#374151' : '#E5E7EB',
            },
          ]}
        >
          <View
            style={[
              styles.sazgarMetaWrap,
              { alignItems: isRTL ? 'flex-end' : 'flex-start' },
            ]}
          >
            <AppText
              variant="bodyLarge"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              style={{ fontSize: 16.5, textAlign: isRTL ? 'right' : 'left' }}
            >
              {isUrdu ? 'سازگار کسٹمر سپورٹ' : 'Sazgar Customer Support'}
            </AppText>
            <AppText
              variant="bodySmall"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              style={{
                marginTop: 3,
                marginBottom: 14,
                textAlign: isRTL ? 'right' : 'left',
                lineHeight: 18,
              }}
            >
              {isUrdu
                ? 'کسی بھی سوال، شکایت یا مدد کے لیے ہماری ٹیم 24 گھنٹے آپ کی خدمت کے لیے موجود ہے۔'
                : 'Direct assistance from our dedicated customer support team whenever you need help.'}
            </AppText>
          </View>

          {/* Using App's Standard Button Component */}
          <Button
            title={isUrdu ? 'سازگار ہیلپ لائن' : 'Sazgar Helpline'}
            variant="primary"
            size="md"
            fullWidth
            onPress={handleSazgarHelpline}
            style={{
              height: 46,
              borderRadius: 8,
              backgroundColor: isDark ? '#374151' : '#111827',
            }}
            textStyle={{
              fontWeight: 'bold',
              fontSize: 15,
            }}
          />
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerBtn: {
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
  scrollContent: {
    paddingTop: 12,
  },
  reassuringSection: {
    marginTop: 4,
    marginBottom: 12,
    paddingHorizontal: 2,
  },
  sectionHeaderWrap: {
    paddingVertical: 8,
    paddingHorizontal: 2,
  },
  sectionTitle: {
    fontSize: 12,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  cardsList: {
    gap: 12,
  },
  serviceCard: {
    borderRadius: 10,
    borderWidth: 1,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 2,
  },
  serviceMetaWrap: {
    width: '100%',
  },
  sazgarCard: {
    borderRadius: 10,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 2,
  },
  sazgarMetaWrap: {
    width: '100%',
  },
});

export default SafetyScreen;
