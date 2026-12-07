import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  type TextInputInstance,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
  StatusBar,
  Image,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';
import { useToast } from '../../components/ui/Toast';
import { Loader } from '../../components/ui/Loader';
import { playNotificationSound } from '../../utils/soundHelper';

export interface ChangePhoneScreenProps {
  currentPhoneNumber?: string;
  onBack: () => void;
  onSuccess: (newPhoneNumber: string) => void;
}

const OTP_LENGTH = 6;
const RESEND_INTERVAL = 45;

export const ChangePhoneScreen: React.FC<ChangePhoneScreenProps> = ({
  currentPhoneNumber = '+92 300 1234567',
  onBack,
  onSuccess,
}) => {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const { isDark, colors } = useTheme();
  const { language, isRTL } = useLanguage();
  const { showToast } = useToast();

  const isUrdu = language === 'ur';

  // Navigation step: 'input_phone' -> 'verify_otp'
  const [step, setStep] = useState<'input_phone' | 'verify_otp'>('input_phone');

  // Phone input states
  const [phone, setPhone] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<TextInputInstance>(null);

  // OTP states
  const [otp, setOtp] = useState('');
  const [isOtpFocused, setIsOtpFocused] = useState(false);
  const [countdown, setCountdown] = useState(RESEND_INTERVAL);
  const otpInputRef = useRef<TextInputInstance>(null);

  // Countdown timer for Resend Code
  useEffect(() => {
    if (step !== 'verify_otp' || countdown <= 0) return;
    const interval = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [step, countdown]);

  // Normalize old phone number for comparison
  const normalizeNumber = (numStr: string) => {
    let digits = numStr.replace(/\D/g, '');
    if (digits.startsWith('92')) {
      digits = digits.substring(2);
    }
    if (digits.startsWith('0')) {
      digits = digits.substring(1);
    }
    return digits;
  };

  const oldRawDigits = normalizeNumber(currentPhoneNumber);

  // Format phone number into clean Pakistani mobile style: "3XX XXXXXXX"
  const handlePhoneChange = (text: string) => {
    let cleaned = text.replace(/\D/g, '');

    // Strip leading zero if typed
    if (cleaned.startsWith('0')) {
      cleaned = cleaned.substring(1);
    }

    // Limit to 10 digits
    if (cleaned.length > 10) {
      cleaned = cleaned.substring(0, 10);
    }

    if (cleaned.length > 3) {
      setPhone(`${cleaned.slice(0, 3)} ${cleaned.slice(3)}`);
    } else {
      setPhone(cleaned);
    }
  };

  // Handle OTP digit changes
  const handleOtpChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, OTP_LENGTH);
    setOtp(cleaned);
  };

  const rawDigits = phone.replace(/\D/g, '');
  const isValid = rawDigits.length === 10 && rawDigits.startsWith('3');
  const fullFormattedNewNumber = `+92\u00A0${rawDigits.slice(0, 3)}\u00A0${rawDigits.slice(3)}`;

  // Step 1: Request OTP for new phone number
  const handleRequestOtp = () => {
    // 1. Check if empty
    if (rawDigits.length === 0) {
      showToast({
        type: 'warning',
        title: isUrdu ? 'موبائل نمبر درکار ہے' : 'Mobile Number Required',
        message: isUrdu
          ? 'براہِ کرم اپنا نیا موبائل نمبر درج کریں۔'
          : 'Please enter your new mobile phone number to proceed.',
      });
      inputRef.current?.focus();
      return;
    }

    // 2. Check if valid Pakistani format (starts with 3, 10 digits)
    if (!isValid) {
      showToast({
        type: 'error',
        title: isUrdu ? 'غلط موبائل نمبر' : 'Invalid Mobile Number',
        message: isUrdu
          ? 'موبائل نمبر 3 سے شروع ہونا چاہیے اور 10 ہندسوں پر مشتمل ہو (مثلاً 300 1234567)'
          : 'Number must start with 3 and have 10 digits (e.g. 300 1234567)',
      });
      return;
    }

    // 3. User Requirement: Check if entered number is the ALREADY registered old number!
    if (rawDigits === oldRawDigits) {
      showToast({
        type: 'error',
        title: isUrdu ? 'پہلے سے موجود نمبر' : 'Number Already In Use',
        message: isUrdu
          ? 'یہ نمبر پہلے سے آپ کے اکاؤنٹ میں رجسٹرڈ ہے! براہِ کرم کوئی نیا نمبر درج کریں۔'
          : 'This phone number is already registered to your account. Please enter a different number.',
      });
      return;
    }

    // Valid new number -> Dispatch OTP and move to verify_otp step
    Keyboard.dismiss();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setOtp('');
      setCountdown(RESEND_INTERVAL);
      setStep('verify_otp');
      showToast({
        type: 'info',
        title: isUrdu ? 'تصدیقی کوڈ بھیج دیا گیا' : 'Verification Code Sent',
        message: isUrdu
          ? `ایک 6 ہندسوں کا کوڈ ${fullFormattedNewNumber} پر بھیج دیا گیا ہے۔`
          : `A 6-digit verification code has been sent to ${fullFormattedNewNumber}`,
      });
    }, 600);
  };

  // Step 2: Resend OTP
  const handleResendOtp = () => {
    if (countdown > 0) return;
    setOtp('');
    setCountdown(RESEND_INTERVAL);
    showToast({
      type: 'info',
      title: isUrdu ? 'نیا کوڈ بھیج دیا گیا' : 'New Code Dispatched',
      message: isUrdu
        ? `ایک نیا کوڈ ${fullFormattedNewNumber} پر بھیج دیا گیا ہے۔`
        : `A new 6-digit code has been sent to ${fullFormattedNewNumber}`,
    });
    otpInputRef.current?.focus();
  };

  // Step 2: Final Verification & Phone Number Update
  const handleVerifyOtp = () => {
    if (otp.length < OTP_LENGTH) {
      showToast({
        type: 'warning',
        title: isUrdu ? 'نامکمل کوڈ' : 'Incomplete Code',
        message: isUrdu
          ? 'براہِ کرم تمام 6 ہندسے درج کریں۔'
          : 'Please enter all 6 digits of your verification code',
      });
      otpInputRef.current?.focus();
      return;
    }

    Keyboard.dismiss();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      onSuccess(fullFormattedNewNumber);
    }, 150);
  };

  // Back Button Navigation
  const handleBack = () => {
    if (step === 'verify_otp') {
      // Return to phone number input so user can edit their number
      setStep('input_phone');
      setOtp('');
    } else {
      onBack();
    }
  };

  // Format countdown mm:ss
  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const isSmall = height < 720;
  const isTablet = width > 550;
  const horizontalPadding = isTablet ? 32 : 20;

  const titleFontSize = isSmall ? 24 : isTablet ? 30 : 27;
  const titleLineHeight = isSmall ? 30 : isTablet ? 36 : 33;

  return (
    <View
      style={[
        styles.root,
        { backgroundColor: isDark ? '#111827' : '#FFFFFF' },
      ]}
    >
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Top Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + 8,
            backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
            borderBottomColor: isDark ? '#374151' : '#E5E7EB',
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.65}
          onPress={handleBack}
          disabled={loading}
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
          {step === 'verify_otp'
            ? isUrdu
              ? 'کوڈ کی تصدیق'
              : 'Verify Code'
            : isUrdu
            ? 'فون نمبر کی تبدیلی'
            : 'Change Phone'}
        </AppText>

        <View style={{ width: 38 }} />
      </View>

      {/* Main Content Area */}
      {step === 'input_phone' ? (
        /* STEP 1: ENTER PHONE NUMBER */
        <TouchableWithoutFeedback
          onPress={() => {
            setIsFocused(false);
            Keyboard.dismiss();
          }}
          accessible={false}
        >
          <View style={styles.innerContainer}>
            <ScrollView
              contentContainerStyle={[
                styles.scrollContent,
                { paddingHorizontal: horizontalPadding },
              ]}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              bounces={false}
            >
              {/* Heading Section */}
              <View
                style={[
                  styles.headingSection,
                  {
                    marginTop: isSmall ? 10 : 16,
                    alignItems: isRTL ? 'flex-end' : 'flex-start',
                  },
                ]}
              >
                {/* Title Line 1 */}
                <AppText
                  variant="h2"
                  weight="bold"
                  color={isDark ? '#FFFFFF' : '#111827'}
                  numberOfLines={1}
                  style={[
                    styles.titleText,
                    {
                      fontSize: titleFontSize,
                      lineHeight: titleLineHeight,
                      textAlign: isRTL ? 'right' : 'left',
                    },
                  ]}
                >
                  {isUrdu ? 'اپنا نیا موبائل نمبر' : 'Enter Your New'}
                </AppText>

                {/* Title Line 2 */}
                <AppText
                  variant="h2"
                  weight="bold"
                  color="#DC2626"
                  numberOfLines={1}
                  style={[
                    styles.titleText,
                    {
                      fontSize: titleFontSize,
                      lineHeight: titleLineHeight,
                      textAlign: isRTL ? 'right' : 'left',
                    },
                  ]}
                >
                  {isUrdu ? 'درج کریں' : 'Phone Number'}
                </AppText>

                {/* Subtitle */}
                <AppText
                  variant="bodyMedium"
                  weight="regular"
                  color={isDark ? '#9CA3AF' : '#6B7280'}
                  style={[styles.subtitle, { textAlign: isRTL ? 'right' : 'left' }]}
                >
                  {isUrdu
                    ? 'ہم آپ کے نئے نمبر پر 6 ہندسوں کا تصدیقی کوڈ بھیجیں گے۔'
                    : 'We’ll send you a verification code to confirm your new phone number.'}
                </AppText>
              </View>

              {/* Form Section */}
              <View style={[styles.formSection, { marginTop: 14 }]}>
                {/* Styled Phone Input Box */}
                <TouchableOpacity
                  activeOpacity={1}
                  onPress={() => {
                    inputRef.current?.focus();
                    setIsFocused(true);
                  }}
                  style={[
                    styles.phoneInputBox,
                    {
                      backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                      borderColor: isFocused ? '#DC2626' : isDark ? '#374151' : '#E2E8F0',
                      flexDirection: 'row',
                    },
                    isFocused && styles.phoneInputBoxFocused,
                  ]}
                >
                  {/* Left: Flag + Code + Divider (Always LTR) */}
                  <View style={[styles.flagPrefixRow, { flexDirection: 'row' }]}>
                    <Image
                      source={require('../../../assets/icons/pakistan-flag.png')}
                      style={styles.flagIcon}
                      resizeMode="cover"
                    />
                    <AppText
                      variant="bodyMedium"
                      weight="bold"
                      color={isDark ? '#FFFFFF' : '#111827'}
                      style={styles.countryCode}
                    >
                      +92
                    </AppText>
                    <View
                      style={[
                        styles.verticalDivider,
                        {
                          backgroundColor: isDark ? '#374151' : '#E2E8F0',
                          marginLeft: 4,
                          marginRight: 10,
                        },
                      ]}
                    />
                  </View>

                  {/* Right: Phone Number Input */}
                  <TextInput
                    ref={inputRef}
                    value={phone}
                    onChangeText={handlePhoneChange}
                    placeholder="300 1234567"
                    placeholderTextColor={isDark ? '#6B7280' : '#94A3B8'}
                    keyboardType="phone-pad"
                    maxLength={12}
                    autoFocus={false}
                    style={[
                      styles.phoneTextInput,
                      {
                        color: isDark ? '#FFFFFF' : '#0F172A',
                        textAlign: 'left',
                        writingDirection: 'ltr',
                      },
                    ]}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                  />
                </TouchableOpacity>
              </View>
            </ScrollView>

            {/* Bottom Actions Bar */}
            <View
              style={[
                styles.bottomBar,
                {
                  paddingHorizontal: horizontalPadding,
                  paddingBottom: Math.max(insets.bottom, 14) + 10,
                  backgroundColor: isDark ? '#111827' : '#FFFFFF',
                  borderTopColor: isDark ? '#1F2937' : '#F3F4F6',
                },
              ]}
            >
              <TouchableOpacity
                activeOpacity={0.8}
                disabled={loading}
                onPress={handleRequestOtp}
                style={[styles.updateBtn, { backgroundColor: '#DC2626' }]}
              >
                {loading ? (
                  <Loader size={22} color="#FFFFFF" />
                ) : (
                  <AppText variant="bodyLarge" weight="bold" color="#FFFFFF" align="center">
                    {isUrdu ? 'نمبر کی تصدیق کریں' : 'Verify Number'}
                  </AppText>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      ) : (
        /* STEP 2: OTP VERIFICATION SCREEN (Identical to Login Auth OTP, with Theme & i18n support) */
        <TouchableWithoutFeedback
          onPress={() => {
            setIsOtpFocused(false);
            Keyboard.dismiss();
          }}
          accessible={false}
        >
          <View style={styles.innerContainer}>
            <ScrollView
              contentContainerStyle={[
                styles.scrollContent,
                { paddingHorizontal: horizontalPadding },
              ]}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              bounces={false}
            >
              {/* Heading Section */}
              <View
                style={[
                  styles.headingSection,
                  {
                    marginTop: isSmall ? 10 : 16,
                    alignItems: isRTL ? 'flex-end' : 'flex-start',
                  },
                ]}
              >
                {/* Title Line 1 */}
                <AppText
                  variant="h2"
                  weight="bold"
                  color={isDark ? '#FFFFFF' : '#111827'}
                  numberOfLines={1}
                  style={[
                    styles.titleText,
                    {
                      fontSize: titleFontSize,
                      lineHeight: titleLineHeight,
                      textAlign: isRTL ? 'right' : 'left',
                    },
                  ]}
                >
                  {isUrdu ? 'درج کریں' : 'Enter'}
                </AppText>

                {/* Title Line 2 */}
                <AppText
                  variant="h2"
                  weight="bold"
                  color="#DC2626"
                  numberOfLines={1}
                  style={[
                    styles.titleText,
                    {
                      fontSize: titleFontSize,
                      lineHeight: titleLineHeight,
                      textAlign: isRTL ? 'right' : 'left',
                    },
                  ]}
                >
                  {isUrdu ? 'تصدیقی کوڈ' : 'Verification Code'}
                </AppText>

                {/* Subtitle with new number */}
                <AppText
                  variant="bodyMedium"
                  weight="regular"
                  color={isDark ? '#9CA3AF' : '#6B7280'}
                  style={[styles.subtitle, { textAlign: isRTL ? 'right' : 'left' }]}
                >
                  {isUrdu
                    ? 'ہم نے 6 ہندسوں کا تصدیقی کوڈ اس نمبر پر بھیجا ہے:\n'
                    : 'We’ve sent a 6-digit verification code to\n'}
                  <AppText
                    variant="bodyMedium"
                    weight="bold"
                    color={isDark ? '#FFFFFF' : '#111827'}
                  >
                    {fullFormattedNewNumber}
                  </AppText>
                </AppText>
              </View>

              {/* OTP Dots Section: 6 circular dots with hidden TextInput */}
              <View style={[styles.otpSection, { marginTop: isSmall ? 8 : 10 }]}>
                <TouchableOpacity
                  activeOpacity={1}
                  onPress={() => {
                    otpInputRef.current?.focus();
                    setIsOtpFocused(true);
                  }}
                  style={styles.dotsTouchArea}
                >
                  <View
                    style={[
                      styles.dotsRow,
                      { flexDirection: isRTL ? 'row-reverse' : 'row' },
                    ]}
                  >
                    {Array.from({ length: OTP_LENGTH }).map((_, index) => {
                      const isFilled = index < otp.length;
                      const isCurrent = index === otp.length && isOtpFocused;
                      const digit = isFilled ? otp[index] : null;

                      return (
                        <View
                          key={index}
                          style={[
                            styles.dotWrapper,
                            isCurrent && styles.dotWrapperActive,
                          ]}
                        >
                          {isFilled ? (
                            <AppText
                              variant="h2"
                              weight="bold"
                              color={isDark ? '#FFFFFF' : '#111827'}
                              align="center"
                              style={styles.digitText}
                            >
                              {digit}
                            </AppText>
                          ) : (
                            <View
                              style={[
                                styles.dot,
                                isCurrent
                                  ? styles.dotCurrent
                                  : isDark
                                  ? styles.dotEmptyDark
                                  : styles.dotEmpty,
                              ]}
                            />
                          )}
                        </View>
                      );
                    })}
                  </View>

                  {/* Hidden TextInput overlaid to capture default native keyboard strokes */}
                  <TextInput
                    ref={otpInputRef}
                    style={styles.hiddenInput}
                    value={otp}
                    onChangeText={handleOtpChange}
                    keyboardType="number-pad"
                    maxLength={OTP_LENGTH}
                    onFocus={() => setIsOtpFocused(true)}
                    onBlur={() => setIsOtpFocused(false)}
                    autoFocus={true}
                    caretHidden={true}
                    selectionColor="transparent"
                  />
                </TouchableOpacity>

                {/* Resend Code / Countdown Timer */}
                <View
                  style={[
                    styles.resendRow,
                    { alignItems: isRTL ? 'flex-end' : 'flex-start' },
                  ]}
                >
                  {countdown > 0 ? (
                    <View style={{ flexDirection: isRTL ? 'row-reverse' : 'row', alignItems: 'center' }}>
                      <AppText
                        variant="bodyMedium"
                        weight="regular"
                        color={isDark ? '#9CA3AF' : '#6B7280'}
                        style={styles.resendText}
                      >
                        {isUrdu ? 'کوڈ موصول نہیں ہوا؟ ' : 'Didn’t receive code? '}
                      </AppText>
                      <AppText
                        variant="bodyMedium"
                        weight="semiBold"
                        color={isDark ? '#D1D5DB' : '#4B5563'}
                      >
                        {isUrdu
                          ? `${formatTimer(countdown)} میں دوبارہ بھیجیں`
                          : `Resend in ${formatTimer(countdown)}`}
                      </AppText>
                    </View>
                  ) : (
                    <View
                      style={[
                        styles.resendActionRow,
                        { flexDirection: isRTL ? 'row-reverse' : 'row' },
                      ]}
                    >
                      <AppText
                        variant="bodyMedium"
                        weight="regular"
                        color={isDark ? '#9CA3AF' : '#6B7280'}
                        style={styles.resendText}
                      >
                        {isUrdu ? 'کوڈ موصول نہیں ہوا؟ ' : 'Didn’t receive code? '}
                      </AppText>
                      <TouchableOpacity
                        onPress={handleResendOtp}
                        activeOpacity={0.7}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      >
                        <AppText
                          variant="bodyMedium"
                          weight="bold"
                          color="#DC2626"
                          style={styles.resendLink}
                        >
                          {isUrdu ? 'کوڈ دوبارہ بھیجیں' : 'Resend Code'}
                        </AppText>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              </View>
            </ScrollView>

            {/* Bottom Actions Bar */}
            <View
              style={[
                styles.bottomBar,
                {
                  paddingHorizontal: horizontalPadding,
                  paddingBottom: Math.max(insets.bottom, 14) + 10,
                  backgroundColor: isDark ? '#111827' : '#FFFFFF',
                  borderTopColor: isDark ? '#1F2937' : '#F3F4F6',
                },
              ]}
            >
              <TouchableOpacity
                activeOpacity={0.8}
                disabled={loading || otp.length !== OTP_LENGTH}
                onPress={handleVerifyOtp}
                style={[
                  styles.updateBtn,
                  {
                    backgroundColor:
                      otp.length === OTP_LENGTH ? '#DC2626' : isDark ? '#374151' : '#E5E7EB',
                  },
                ]}
              >
                {loading ? (
                  <Loader size={22} color="#FFFFFF" />
                ) : (
                  <AppText
                    variant="bodyLarge"
                    weight="bold"
                    color={
                      otp.length === OTP_LENGTH
                        ? '#FFFFFF'
                        : isDark
                        ? '#9CA3AF'
                        : '#9CA3AF'
                    }
                    align="center"
                  >
                    {isUrdu ? 'نمبر تبدیل کریں' : 'Verify & Update Number'}
                  </AppText>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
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
  innerContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  scrollContent: {
    paddingTop: 8,
  },
  headingSection: {
    width: '100%',
    marginBottom: 16,
  },
  titleText: {
    width: '100%',
    letterSpacing: -0.4,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14.5,
    lineHeight: 21,
  },
  formSection: {
    width: '100%',
  },
  phoneInputBox: {
    height: 54,
    borderRadius: 8,
    borderWidth: 1.5,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  phoneInputBoxFocused: {
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  flagPrefixRow: {
    alignItems: 'center',
  },
  flagIcon: {
    width: 28,
    height: 18,
    borderRadius: 2.5,
  },
  countryCode: {
    fontSize: 15,
    marginHorizontal: 8,
  },
  verticalDivider: {
    width: 1.5,
    height: 24,
  },
  phoneTextInput: {
    flex: 1,
    fontSize: 16.5,
    fontWeight: '600',
    height: '100%',
    paddingVertical: 0,
    marginLeft: 6,
  },
  otpSection: {
    width: '100%',
  },
  dotsTouchArea: {
    width: '100%',
    paddingVertical: 2,
    position: 'relative',
    justifyContent: 'center',
  },
  dotsRow: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 14,
  },
  dotWrapper: {
    width: 38,
    height: 38,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotWrapperActive: {
    backgroundColor: 'rgba(220, 38, 38, 0.06)',
  },
  digitText: {
    fontSize: 26,
    lineHeight: 32,
    includeFontPadding: false,
  },
  dot: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  dotEmpty: {
    backgroundColor: '#D1D5DB',
  },
  dotEmptyDark: {
    backgroundColor: '#4B5563',
  },
  dotCurrent: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FEE2E2',
    borderWidth: 2,
    borderColor: '#DC2626',
  },
  hiddenInput: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.01,
    color: 'transparent',
  },
  resendRow: {
    marginTop: 8,
  },
  resendActionRow: {
    alignItems: 'center',
  },
  resendText: {
    fontSize: 13.5,
    lineHeight: 20,
  },
  resendLink: {
    fontSize: 13.5,
    lineHeight: 20,
  },
  bottomBar: {
    width: '100%',
    paddingTop: 12,
    gap: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  updateBtn: {
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ChangePhoneScreen;
