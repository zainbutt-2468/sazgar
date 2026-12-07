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
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { AppText } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { AuthHeader } from '../../components/ui/AuthHeader';
import { useScreenNavBar } from '../../utils/navigationBarController';
import { useToast } from '../../components/ui/Toast';
import { fontFamilies } from '../../theme/typography';
import { playNotificationSound } from '../../utils/soundHelper';

export interface OtpVerificationScreenProps {
  phoneNumber?: string;
  onBack?: () => void;
  onVerifySuccess?: (otp: string) => void;
}

const OTP_LENGTH = 6;
const RESEND_INTERVAL = 45;

export const OtpVerificationScreen: React.FC<OtpVerificationScreenProps> = ({
  phoneNumber = '+92 300 1234567',
  onBack,
  onVerifySuccess,
}) => {
  const { colors } = useTheme();
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { showToast } = useToast();

  const [otp, setOtp] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(RESEND_INTERVAL);
  const inputRef = useRef<TextInputInstance>(null);

  // Keep Android system navigation bar pure white with dark buttons
  useScreenNavBar('#FFFFFF', 'dark');

  // Countdown timer for Resend Code
  useEffect(() => {
    if (countdown <= 0) return;
    const interval = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [countdown]);

  // Handle OTP digit changes
  const handleOtpChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, OTP_LENGTH);
    setOtp(cleaned);
  };

  const handleResendCode = () => {
    if (countdown > 0) return;
    setOtp('');
    setCountdown(RESEND_INTERVAL);
    showToast({
      type: 'info',
      title: 'New Code Dispatched',
      message: `A new 6-digit code has been sent to ${phoneNumber}`,
    });
    inputRef.current?.focus();
  };

  const handleVerify = () => {
    if (otp.length < OTP_LENGTH) {
      showToast({
        type: 'warning',
        title: 'Incomplete Code',
        message: 'Please enter all 6 digits of your verification code',
      });
      inputRef.current?.focus();
      return;
    }

    Keyboard.dismiss();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      // Play custom notification sound once with success toast
      playNotificationSound();
      showToast({
        type: 'success',
        title: 'Verification Successful',
        message: 'Your phone number has been verified',
      });

      if (onVerifySuccess) {
        onVerifySuccess(otp);
      }
    }, 1200);
  };

  // Exact container layout measurement to prevent initial layout glitches
  const [containerHeight, setContainerHeight] = useState<number>(0);
  const [containerWidth, setContainerWidth] = useState<number>(0);

  const onLayout = (e: any) => {
    const { width: w, height: h } = e.nativeEvent.layout;
    if (h > 0 && h !== containerHeight) setContainerHeight(h);
    if (w > 0 && w !== containerWidth) setContainerWidth(w);
  };

  const activeHeight = containerHeight > 0 ? containerHeight : height;
  const activeWidth = containerWidth > 0 ? containerWidth : width;

  // Responsive Breakpoints matching LoginScreen
  const isSmall = activeHeight < 720;
  const isTablet = activeWidth > 550;
  const horizontalPadding = isTablet ? 32 : 22;

  // Prominent Heading size identical to LoginScreen
  const titleFontSize = isSmall ? 25 : isTablet ? 31 : 28;
  const titleLineHeight = isSmall ? 32 : isTablet ? 38 : 35;

  // Safe-area bottom padding for fixed footer container
  const footerBottomPadding = insets.bottom > 0 ? insets.bottom + 8 : 16;

  // Format countdown mm:ss
  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <View
      onLayout={onLayout}
      style={[
        styles.root,
        { backgroundColor: '#FFFFFF' },
      ]}
    >
      <StatusBar
        barStyle="dark-content"
      />

      {/* Top Header: Open Back button and Centered Logo */}
      <AuthHeader
        onBack={onBack}
        showBack={Boolean(onBack)}
      />

      {/* Main Container */}
      <TouchableWithoutFeedback
        onPress={() => {
          setIsFocused(false);
          Keyboard.dismiss();
        }}
        accessible={false}
      >
        <View style={styles.innerContainer}>
          {/* Scrollable Form Content */}
          <ScrollView
            contentContainerStyle={[
              styles.scrollContent,
              { paddingHorizontal: horizontalPadding },
            ]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            {/* Heading Section: Identical layout to LoginScreen */}
            <View style={[styles.headingSection, { marginTop: isSmall ? 6 : 12 }]}>
              {/* Title Line 1: "Enter" (Clean Dark) */}
              <AppText
                variant="h2"
                weight="bold"
                color="#111827"
                style={[
                  styles.titleText,
                  { fontSize: titleFontSize, lineHeight: titleLineHeight },
                ]}
              >
                Enter
              </AppText>

              {/* Title Line 2: "Verification Code" (Primary Red) */}
              <AppText
                variant="h2"
                weight="bold"
                color={colors.primary}
                style={[
                  styles.titleText,
                  { fontSize: titleFontSize, lineHeight: titleLineHeight },
                ]}
              >
                Verification Code
              </AppText>

              {/* Subtitle / Description under heading */}
              <AppText
                variant="bodyMedium"
                weight="regular"
                color="#6B7280"
                style={[styles.subtitle, { marginTop: isSmall ? 6 : 8 }]}
              >
                {'We’ve sent a 6-digit code to\n'}
                <AppText
                  variant="bodyMedium"
                  weight="bold"
                  color="#111827"
                >
                  {phoneNumber.replace(/ /g, '\u00A0')}
                </AppText>
              </AppText>
            </View>

            {/* OTP Dots Section: Left-aligned 6 circular dots (NO square boxes) */}
            <View style={[styles.otpSection, { marginTop: isSmall ? 8 : 10 }]}>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => {
                  inputRef.current?.focus();
                  setIsFocused(true);
                }}
                style={styles.dotsTouchArea}
              >
                <View style={styles.dotsRow}>
                  {Array.from({ length: OTP_LENGTH }).map((_, index) => {
                    const isFilled = index < otp.length;
                    const isCurrent = index === otp.length && isFocused;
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
                            color="#111827"
                            align="center"
                            style={styles.digitText}
                          >
                            {digit}
                          </AppText>
                        ) : (
                          <View
                            style={[
                              styles.dot,
                              isCurrent ? styles.dotCurrent : styles.dotEmpty,
                            ]}
                          />
                        )}
                      </View>
                    );
                  })}
                </View>

                {/* Hidden TextInput overlaid to capture keyboard strokes smoothly */}
                <TextInput
                  ref={inputRef}
                  style={styles.hiddenInput}
                  value={otp}
                  onChangeText={handleOtpChange}
                  keyboardType="number-pad"
                  maxLength={OTP_LENGTH}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  autoFocus={false}
                  caretHidden={true}
                  selectionColor="transparent"
                />
              </TouchableOpacity>

              {/* Resend Code / Countdown Timer */}
              <View style={styles.resendRow}>
                {countdown > 0 ? (
                  <AppText
                    variant="bodyMedium"
                    weight="regular"
                    color="#6B7280"
                    style={styles.resendText}
                  >
                    {'Didn’t receive code? '}
                    <AppText
                      variant="bodyMedium"
                      weight="semiBold"
                      color="#9CA3AF"
                    >
                      {`Resend in ${formatTimer(countdown)}`}
                    </AppText>
                  </AppText>
                ) : (
                  <View style={styles.resendActionRow}>
                    <AppText
                      variant="bodyMedium"
                      weight="regular"
                      color="#6B7280"
                      style={styles.resendText}
                    >
                      {'Didn’t receive code? '}
                    </AppText>
                    <TouchableOpacity
                      onPress={handleResendCode}
                      activeOpacity={0.7}
                      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    >
                      <AppText
                        variant="bodyMedium"
                        weight="bold"
                        color={colors.primary}
                        style={styles.resendLink}
                      >
                        Resend Code
                      </AppText>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </View>
          </ScrollView>

          {/* Bottom Action Button Fixed at Bottom inside single footer container */}
          {/* Note: Terms and Privacy text is intentionally NOT included per user instruction */}
          <View
            style={[
              styles.bottomContainer,
              {
                paddingHorizontal: horizontalPadding,
                paddingBottom: footerBottomPadding,
                backgroundColor: '#FFFFFF',
              },
            ]}
          >
            <Button
              title="Verify & Continue"
              variant="primary"
              size="md"
              loading={loading}
              disabled={otp.length !== OTP_LENGTH}
              onPress={handleVerify}
              fullWidth
              style={styles.verifyBtn}
              textStyle={styles.verifyBtnText}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 16,
  },
  headingSection: {
    width: '100%',
  },
  titleText: {
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    maxWidth: 340,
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
    flexDirection: 'row',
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
    backgroundColor: 'rgba(220, 38, 38, 0.04)',
  },
  digitText: {
    fontSize: 26,
    lineHeight: 32,
    includeFontPadding: false,
    color: '#111827',
  },
  dot: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  dotEmpty: {
    backgroundColor: '#D1D5DB',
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
    alignItems: 'flex-start',
  },
  resendActionRow: {
    flexDirection: 'row',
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
  bottomContainer: {
    width: '100%',
    paddingTop: 12,
  },
  verifyBtn: {
    height: 50,
    borderRadius: 8,
  },
  verifyBtnText: {
    fontSize: 15.5,
    letterSpacing: 0.2,
  },
  keyboardSection: {
    width: '100%',
    alignItems: 'center',
  },
});

export default OtpVerificationScreen;
