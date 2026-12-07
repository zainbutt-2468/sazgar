import React, { useState, useRef } from 'react';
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
  Text,
  Image,
  useWindowDimensions,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { AppText } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { AuthHeader } from '../../components/ui/AuthHeader';
import { useScreenNavBar } from '../../utils/navigationBarController';
import { useToast } from '../../components/ui/Toast';
import { fontFamilies } from '../../theme/typography';
import { LegalModal, LegalDocType } from '../../components/ui/LegalModal';

export interface LoginScreenProps {
  onBack?: () => void;
  onSuccess?: (phoneNumber: string) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onBack,
  onSuccess,
}) => {
  const { colors } = useTheme();
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { showToast } = useToast();

  const [phone, setPhone] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const inputRef = useRef<TextInputInstance>(null);

  // Set Android system navigation bar to pure white with dark buttons
  useScreenNavBar('#FFFFFF', 'dark');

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

  const rawDigits = phone.replace(/\D/g, '');
  const isValid = rawDigits.length === 10 && rawDigits.startsWith('3');

  const handleContinue = () => {
    if (rawDigits.length === 0) {
      showToast({
        type: 'warning',
        title: 'Mobile Number Required',
        message: 'Please enter your mobile phone number to proceed',
      });
      inputRef.current?.focus();
      return;
    }

    if (!isValid) {
      showToast({
        type: 'error',
        title: 'Invalid Mobile Number',
        message: 'Number must start with 3 and have 10 digits (e.g. 300 1234567)',
      });
      return;
    }

    Keyboard.dismiss();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      const fullNumber = `+92${rawDigits}`;
      showToast({
        type: 'success',
        title: 'OTP Code Dispatched',
        message: `Verification code sent to ${fullNumber}`,
      });

      if (onSuccess) {
        onSuccess(fullNumber);
      }
    }, 1200);
  };

  // Exact container layout measurement
  const [containerHeight, setContainerHeight] = useState<number>(0);
  const [containerWidth, setContainerWidth] = useState<number>(0);

  const onLayout = (e: any) => {
    const { width: w, height: h } = e.nativeEvent.layout;
    if (h > 0 && h !== containerHeight) setContainerHeight(h);
    if (w > 0 && w !== containerWidth) setContainerWidth(w);
  };

  const activeHeight = containerHeight > 0 ? containerHeight : height;
  const activeWidth = containerWidth > 0 ? containerWidth : width;

  // Responsive Breakpoints
  const isSmall = activeHeight < 720;
  const isTablet = activeWidth > 550;
  const horizontalPadding = isTablet ? 32 : 22;

  // Prominently sized heading (slightly increased from 25 to 28 for clean prominence)
  const titleFontSize = isSmall ? 25 : isTablet ? 31 : 28;
  const titleLineHeight = isSmall ? 32 : isTablet ? 38 : 35;

  // Requirement 2, 3, 4, 5: Dynamic safe-area padding applied to footer container
  // Seamlessly handles Android 3-button navigation (insets.bottom ~48), gesture bar (insets.bottom ~20),
  // and iOS home indicator (insets.bottom ~34).
  const footerBottomPadding = insets.bottom > 0 ? insets.bottom + 8 : 16;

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
          {/* Scrollable Main Form Content */}
          <ScrollView
            contentContainerStyle={[
              styles.scrollContent,
              { paddingHorizontal: horizontalPadding },
            ]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            {/* Heading Section: Shifted higher up with balanced boldness */}
            <View style={[styles.headingSection, { marginTop: isSmall ? 6 : 12 }]}>
              {/* Title Line 1: "Enter Your" (Clean Dark) */}
              <AppText
                variant="h2"
                weight="bold"
                color="#111827"
                style={[
                  styles.titleText,
                  { fontSize: titleFontSize, lineHeight: titleLineHeight },
                ]}
              >
                Enter Your
              </AppText>

              {/* Title Line 2: "Phone Number" (Primary Red) */}
              <AppText
                variant="h2"
                weight="bold"
                color={colors.primary}
                style={[
                  styles.titleText,
                  { fontSize: titleFontSize, lineHeight: titleLineHeight },
                ]}
              >
                Phone Number
              </AppText>

              {/* Subtitle */}
              <AppText
                variant="bodyMedium"
                weight="regular"
                color="#6B7280"
                style={[styles.subtitle, { marginTop: isSmall ? 6 : 8 }]}
              >
                We’ll send you a verification code to get started.
              </AppText>
            </View>

            {/* Form Section */}
            <View style={[styles.formSection, { marginTop: isSmall ? 18 : 22 }]}>
              {/* Label */}
              <AppText
                variant="bodyMedium"
                weight="semiBold"
                color="#374151"
                style={styles.inputLabel}
              >
                Phone Number
              </AppText>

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
                    backgroundColor: '#FFFFFF',
                    borderColor: isFocused
                      ? colors.primary
                      : '#E2E8F0',
                  },
                  isFocused && styles.phoneInputBoxFocused,
                ]}
              >
                {/* Left: Flag + Code + Divider */}
                <View style={styles.flagPrefixRow}>
                  <Image
                    source={require('../../../assets/icons/pakistan-flag.png')}
                    style={styles.flagIcon}
                    resizeMode="cover"
                  />
                  <AppText
                    variant="bodyMedium"
                    weight="bold"
                    color="#111827"
                    style={styles.countryCode}
                  >
                    +92
                  </AppText>
                  <View
                    style={[
                      styles.verticalDivider,
                      {
                        backgroundColor: '#E2E8F0',
                      },
                    ]}
                  />
                </View>

                {/* Right: Actual Input */}
                <TextInput
                  ref={inputRef}
                  style={[
                    styles.textInput,
                    {
                      color: '#111827',
                      textAlign: 'left',
                    },
                  ]}
                  value={phone}
                  onChangeText={handlePhoneChange}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="300 1234567"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="phone-pad"
                  maxLength={12}
                  selectionColor={colors.primary}
                  autoFocus={false}
                />
              </TouchableOpacity>
            </View>
          </ScrollView>

          {/* Requirement 2, 4: Bottom Button & Legal Links Fixed at Bottom inside single footer */}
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
              title="Continue"
              variant="primary"
              size="md"
              loading={loading}
              onPress={handleContinue}
              fullWidth
              style={styles.continueBtn}
              textStyle={styles.continueBtnText}
            />

            {/* Terms of Service & Privacy Policy Clickable Links */}
            <View style={styles.termsRow}>
              <AppText
                variant="caption"
                weight="regular"
                color="#6B7280"
                align="center"
                style={styles.termsText}
              >
                {'Sazgar '}
                <Text
                  onPress={() => setLegalDoc('terms')}
                  style={[styles.termsLink, { color: colors.primary }]}
                >
                  Terms
                </Text>
                {' & '}
                <Text
                  onPress={() => setLegalDoc('privacy')}
                  style={[styles.termsLink, { color: colors.primary }]}
                >
                  Privacy Policy
                </Text>
              </AppText>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>

      {/* Modal for viewing Terms of Service or Privacy Policy */}
      <LegalModal
        type={legalDoc}
        visible={legalDoc !== null}
        onClose={() => setLegalDoc(null)}
      />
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
    fontSize: 13.5,
    lineHeight: 20,
    maxWidth: 320,
  },
  formSection: {
    width: '100%',
  },
  inputLabel: {
    marginBottom: 6,
    fontSize: 13.5,
  },
  phoneInputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    borderWidth: 1.2,
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  phoneInputBoxFocused: {
    borderWidth: 1.5,
  },
  flagPrefixRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
  },
  flagIcon: {
    width: 24,
    height: 16,
    borderRadius: 2.5,
    marginRight: 7,
    alignSelf: 'center',
  },
  countryCode: {
    fontSize: 15,
    includeFontPadding: false,
    textAlignVertical: 'center',
    lineHeight: 20,
    marginTop: Platform.OS === 'android' ? 2.5 : 0,
  },
  verticalDivider: {
    width: 1,
    height: 18,
    marginHorizontal: 10,
    alignSelf: 'center',
  },
  textInput: {
    flex: 1,
    height: '100%',
    fontSize: 15,
    fontWeight: '500',
    paddingVertical: 0,
    textAlignVertical: 'center',
    includeFontPadding: false,
    marginTop: Platform.OS === 'android' ? -1.5 : 0,
  },
  bottomContainer: {
    width: '100%',
    paddingTop: 8,
  },
  continueBtn: {
    height: 50,
    borderRadius: 8,
  },
  continueBtnText: {
    fontSize: 15.5,
    letterSpacing: 0.2,
  },
  termsRow: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    paddingHorizontal: 16,
    width: '100%',
  },
  termsText: {
    fontFamily: fontFamilies.regular,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
  },
  termsLink: {
    fontFamily: fontFamilies.bold,
    textDecorationLine: 'none',
  },
  keyboardSection: {
    width: '100%',
    alignItems: 'center',
  },
});

export default LoginScreen;
