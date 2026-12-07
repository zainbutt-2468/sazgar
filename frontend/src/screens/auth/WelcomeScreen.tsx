import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  useWindowDimensions,
  StatusBar,
  ScrollView,
  Platform,
  LayoutChangeEvent,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';
import { fontFamilies } from '../../theme/typography';
import { LegalModal, LegalDocType } from '../../components/ui/LegalModal';
import { useScreenNavBar } from '../../utils/navigationBarController';

export interface WelcomeScreenProps {
  onCreateAccount?: () => void;
  onLogin?: () => void;
  onOpenDashboard?: () => void;
  onOpenViewer?: () => void;
  onNavigateScreen?: (
    screen:
      | 'splash'
      | 'welcome'
      | 'login'
      | 'otp'
      | 'role_selection'
      | 'complete_profile'
      | 'customer_dashboard'
  ) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onCreateAccount,
  onLogin,
  onOpenDashboard,
  onOpenViewer,
  onNavigateScreen,
}) => {
  const { colors } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  // State to show Terms of Service or Privacy Policy modal
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  // State for temporary Dev Welcome Viewer modal
  const [showViewerModal, setShowViewerModal] = useState<boolean>(false);

  // Exact native layout measurements to ensure 100% correct first-frame rendering
  const [measuredHeight, setMeasuredHeight] = useState<number>(0);
  const [measuredWidth, setMeasuredWidth] = useState<number>(0);

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const { width: w, height: h } = e.nativeEvent.layout;
    if (h > 0 && h !== measuredHeight) setMeasuredHeight(h);
    if (w > 0 && w !== measuredWidth) setMeasuredWidth(w);
  }, [measuredHeight, measuredWidth]);

  const activeHeight = measuredHeight > 0 ? measuredHeight : height;
  const activeWidth = measuredWidth > 0 ? measuredWidth : width;

  // Keep Android navigation bar perfectly matching the red bottom section
  useScreenNavBar('#DC2626', 'light');

  // Dynamic responsive breakpoints tuned for devices like Redmi Note 10, Realme C25 & tablets
  const isTablet = activeWidth > 550;
  const isSmallScreen = activeHeight < 760;
  const isMediumScreen = activeHeight >= 760 && activeHeight < 860;
  const isTallScreen = activeHeight >= 860;

  // 1. Proportional Logo Sizing (slightly larger)
  const logoMaxHeight = isSmallScreen ? 58 : isMediumScreen ? 70 : 80;
  const logoWidth = Math.min(activeWidth * 0.76, logoMaxHeight * 2.76);
  const logoHeight = logoWidth / 2.76;

  // 2. Proportional Illustration Sizing (slightly increased)
  const illustMaxHeight = isSmallScreen
    ? Math.min(175, activeHeight * 0.24)
    : isMediumScreen
    ? Math.min(220, activeHeight * 0.28)
    : Math.min(265, activeHeight * 0.31);
  const illustWidth = Math.min(
    activeWidth * (isSmallScreen ? 0.88 : 0.92),
    isTablet ? 480 : illustMaxHeight * 1.58
  );
  const illustHeight = illustWidth / 1.58;

  // 3. Proportional Typography Sizing (slightly increased)
  const headlineFontSize = isSmallScreen ? 31 : isMediumScreen ? 35 : 39;
  const headlineLineHeight = isSmallScreen ? 38 : isMediumScreen ? 43 : 47;

  const subtitleFontSize = isSmallScreen ? 14.5 : isMediumScreen ? 15.5 : 16.5;
  const subtitleLineHeight = isSmallScreen ? 21 : isMediumScreen ? 23 : 25;

  // 4. Dynamic Margins and Spacings
  const centerPadding = isSmallScreen ? 4 : isMediumScreen ? 10 : 16;
  const logoMargin = isSmallScreen ? 2 : isMediumScreen ? 6 : 8;
  const illustMargin = isSmallScreen ? 4 : isMediumScreen ? 8 : 10;

  // 5. Bottom Red Section Sizing
  const btnHeight = isSmallScreen ? 46 : 50;
  const btnFontSize = isSmallScreen ? 15 : 16;
  const waveCurveHeight = isSmallScreen ? 26 : isMediumScreen ? 32 : 38;

  // Bottom spacing for buttons and legal terms:
  // Dynamically uses insets.bottom from react-native-safe-area-context so all content
  // sits cleanly and completely above the system navigation bar (3-button, gesture, or iOS home bar).
  const bottomPadding = insets.bottom > 0 ? insets.bottom + 8 : (isSmallScreen ? 10 : 14);

  const topInset =
    Math.max(
      insets.top,
      Platform.OS === 'android' ? (StatusBar.currentHeight || 24) : 44
    ) + (isSmallScreen ? 4 : 10);

  const devScreens = [
    {
      id: 'splash',
      title: 'Splash Screen',
      subtitle: 'Brand wavy red splash animation',
      icon: 'sparkles-outline' as const,
      color: '#DC2626',
    },
    {
      id: 'welcome',
      title: 'Welcome Screen',
      subtitle: 'Main onboarding & branding landing',
      icon: 'hand-left-outline' as const,
      color: '#E11D2E',
    },
    {
      id: 'login',
      title: 'Phone Login',
      subtitle: 'Pakistani phone number (+92)',
      icon: 'call-outline' as const,
      color: '#2563EB',
    },
    {
      id: 'otp',
      title: 'OTP Verification',
      subtitle: '6-digit SMS code entry',
      icon: 'keypad-outline' as const,
      color: '#D97706',
    },
    {
      id: 'role_selection',
      title: 'Role Selection',
      subtitle: 'Worker or Customer choosing',
      icon: 'people-outline' as const,
      color: '#7C3AED',
    },
    {
      id: 'complete_profile',
      title: 'Complete Profile',
      subtitle: 'Name, CNIC, City setup form',
      icon: 'person-circle-outline' as const,
      color: '#059669',
    },
    {
      id: 'customer_dashboard',
      title: 'Customer Dashboard',
      subtitle: 'Red mixing entrance & full dashboard',
      icon: 'speedometer-outline' as const,
      color: '#DC2626',
    },
  ];

  return (
    <View
      onLayout={onLayout}
      style={[styles.container, { backgroundColor: '#FFFFFF' }]}
    >
      <StatusBar
        barStyle="dark-content"
      />

      {/* Main Responsive Scrollable Layout - flexGrow: 1 dynamically adapts without rigid minHeight */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        bounces={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* UPPER WHITE SECTION: Flex 1 so it fills available space evenly */}
        <View style={[styles.upperSection, { paddingTop: topInset }]}>
          {/* Center Brand Group: Logo, Illustration, Headline, Subtitle */}
          <View style={[styles.centerGroup, { paddingVertical: centerPadding }]}>
            {/* Sazgar Horizontal Logo */}
            <View style={[styles.logoRow, { marginBottom: logoMargin }]}>
              <Image
                source={require('../../../assets/logo/logo.png')}
                style={{ width: logoWidth, height: logoHeight }}
                resizeMode="contain"
              />
            </View>

            {/* Handshake Illustration */}
            <View style={[styles.illustrationRow, { marginVertical: illustMargin }]}>
              <Image
                source={require('../../../assets/illustrations/welcome_illustration.png')}
                style={{ width: illustWidth, height: illustHeight }}
                resizeMode="contain"
              />
            </View>

            {/* Headline and Subtitle */}
            <View style={styles.textContainer}>
              <AppText
                variant="h1"
                weight="bold"
                color="#111827"
                align="center"
                style={[
                  styles.headlineText,
                  { fontSize: headlineFontSize, lineHeight: headlineLineHeight },
                ]}
              >
                Welcome to{' '}
                <AppText
                  variant="h1"
                  weight="bold"
                  color={colors.primary}
                  style={[
                    styles.headlineText,
                    { fontSize: headlineFontSize, lineHeight: headlineLineHeight },
                  ]}
                >
                  Sazgar
                </AppText>
              </AppText>

              <AppText
                variant="bodyMedium"
                weight="regular"
                color="#4B5563"
                align="center"
                style={[
                  styles.subtitleText,
                  {
                    fontSize: subtitleFontSize,
                    lineHeight: subtitleLineHeight,
                    marginTop: isSmallScreen ? 6 : 8,
                  },
                ]}
              >
                Connecting Skilled Hands with Real Opportunities across Pakistan
              </AppText>
            </View>
          </View>
        </View>

        {/* LOWER SECTION: Bottom Wave + Solid Red Background + Buttons */}
        <View style={styles.bottomSection}>
          {/* Wave SVG Header Transition */}
          <View style={[styles.waveWrapper, { height: waveCurveHeight }]}>
            <Svg
              width="100%"
              height="100%"
              viewBox="0 0 100 36"
              preserveAspectRatio="none"
              style={StyleSheet.absoluteFill}
            >
              <Defs>
                <LinearGradient id="welcomeWaveGrad" x1="0" y1="0" x2="0" y2="1">
                  <Stop
                    offset="0%"
                    stopColor="#E11D2E"
                    stopOpacity="1"
                  />
                  <Stop
                    offset="100%"
                    stopColor="#DC2626"
                    stopOpacity="1"
                  />
                </LinearGradient>
              </Defs>
              <Path
                d="M 0,16 Q 28,32 55,20 T 100,6 L 100,36 L 0,36 Z"
                fill="url(#welcomeWaveGrad)"
              />
            </Svg>
          </View>

          {/* Solid Red Background Holding Buttons and Terms */}
          <View
            style={[
              styles.bottomBody,
              {
                backgroundColor: '#DC2626',
                paddingBottom: bottomPadding,
              },
            ]}
          >
            <View style={styles.buttonsInner}>
              {/* Button 1: Create an Account */}
              <TouchableOpacity
                activeOpacity={0.88}
                onPress={onCreateAccount}
                style={[
                  styles.btnPrimary,
                  {
                    height: btnHeight,
                    backgroundColor: '#FFFFFF',
                    shadowColor: '#000000',
                  },
                ]}
              >
                <AppText
                  variant="bodyLarge"
                  weight="semiBold"
                  color="#E11D2E"
                  align="center"
                  style={[
                    styles.btnText,
                    { fontSize: btnFontSize },
                  ]}
                >
                  Create an Account
                </AppText>
              </TouchableOpacity>

              {/* Button 2: Login */}
              <TouchableOpacity
                activeOpacity={0.82}
                onPress={onLogin}
                style={[
                  styles.btnSecondary,
                  {
                    height: btnHeight,
                    borderColor: 'rgba(255, 255, 255, 0.95)',
                    backgroundColor: 'transparent',
                  },
                ]}
              >
                <AppText
                  variant="bodyLarge"
                  weight="semiBold"
                  color="#FFFFFF"
                  align="center"
                  style={[
                    styles.btnText,
                    { fontSize: btnFontSize },
                  ]}
                >
                  Log In
                </AppText>
              </TouchableOpacity>

              {/* Legal Terms of Service & Privacy Policy Clickable Links */}
              <View style={styles.termsRow}>
                <AppText
                  variant="caption"
                  weight="regular"
                  color="rgba(255, 255, 255, 0.95)"
                  align="center"
                  style={styles.termsText}
                >
                  {'Sazgar '}
                  <Text
                    onPress={() => setLegalDoc('terms')}
                    style={styles.termsLink}
                  >
                    Terms
                  </Text>
                  {' & '}
                  <Text
                    onPress={() => setLegalDoc('privacy')}
                    style={styles.termsLink}
                  >
                    Privacy Policy
                  </Text>
                </AppText>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Modal for viewing Terms of Service or Privacy Policy */}
      <LegalModal
        type={legalDoc}
        visible={legalDoc !== null}
        onClose={() => setLegalDoc(null)}
      />

      {/* Dev Welcome Viewer Modal */}
      <Modal
        visible={showViewerModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowViewerModal(false)}
      >
        <View style={styles.viewerModalBackdrop}>
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            activeOpacity={1}
            onPress={() => setShowViewerModal(false)}
          />
          <View style={styles.viewerModalCard}>
            <View style={styles.viewerModalHeader}>
              <View style={styles.viewerModalTitleRow}>
                <View style={styles.viewerIconBox}>
                  <Ionicons name="layers" size={18} color="#DC2626" />
                </View>
                <View>
                  <AppText variant="bodyLarge" weight="bold" color="#111827">
                    Welcome Viewer
                  </AppText>
                  <AppText variant="caption" weight="regular" color="#6B7280">
                    Quick Screen Switcher (Dev Tools)
                  </AppText>
                </View>
              </View>
              <TouchableOpacity
                onPress={() => setShowViewerModal(false)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                style={styles.viewerCloseBtn}
              >
                <Ionicons name="close" size={20} color="#4B5563" />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={styles.viewerList}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ gap: 8, paddingBottom: 6 }}
            >
              {devScreens.map((screen) => (
                <TouchableOpacity
                  key={screen.id}
                  activeOpacity={0.7}
                  onPress={() => {
                    setShowViewerModal(false);
                    if (onNavigateScreen) {
                      onNavigateScreen(screen.id as any);
                    }
                  }}
                  style={styles.screenItemRow}
                >
                  <View style={[styles.screenItemIcon, { backgroundColor: `${screen.color}15` }]}>
                    <Ionicons name={screen.icon} size={18} color={screen.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <AppText variant="bodyMedium" weight="semiBold" color="#1F2937">
                      {screen.title}
                    </AppText>
                    <AppText variant="caption" weight="regular" color="#6B7280">
                      {screen.subtitle}
                    </AppText>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    width: '100%',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  upperSection: {
    flex: 1,
    justifyContent: 'space-between',
    width: '100%',
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 22,
    zIndex: 20,
  },
  langBtn: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    minWidth: 74,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerGroup: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: 18,
  },
  logoRow: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationRow: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    alignItems: 'center',
    paddingHorizontal: 12,
    width: '100%',
  },
  headlineText: {
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  subtitleText: {
    maxWidth: 360,
    textAlign: 'center',
  },
  bottomSection: {
    width: '100%',
    zIndex: 20,
  },
  waveWrapper: {
    width: '100%',
    marginBottom: -1, // Overlaps by 1px to eliminate any sub-pixel gap on high-DPI screens
  },
  bottomBody: {
    width: '100%',
    paddingTop: 12,
  },
  buttonsInner: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    paddingHorizontal: 22,
    gap: 8,
  },
  btnPrimary: {
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 4,
  },
  btnSecondary: {
    borderRadius: 8,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    includeFontPadding: false,
  },
  urduBtnText: {
    fontFamily: fontFamilies.bold,
    includeFontPadding: false,
    paddingTop: Platform.OS === 'android' ? 2 : 0,
  },
  termsRow: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    marginBottom: 4,
    paddingHorizontal: 16,
    width: '100%',
  },
  termsText: {
    fontFamily: fontFamilies.regular,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.95)',
  },
  termsLink: {
    color: '#FFFFFF',
    fontFamily: fontFamilies.bold,
    textDecorationLine: 'none',
  },
  floatingDevBar: {
    position: 'absolute',
    right: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    zIndex: 999,
    elevation: 10,
  },
  floatingViewerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderWidth: 1.2,
    borderColor: '#FECACA',
    borderRadius: 20,
    paddingVertical: 7,
    paddingHorizontal: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 5,
    elevation: 4,
  },
  floatingDashboardBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#DC2626',
    borderRadius: 20,
    paddingVertical: 7,
    paddingHorizontal: 13,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.28,
    shadowRadius: 6,
    elevation: 5,
  },
  floatingBtnText: {
    includeFontPadding: false,
    fontSize: 12.5,
  },
  viewerModalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  viewerModalCard: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '80%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  viewerModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    marginBottom: 12,
  },
  viewerModalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  viewerIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewerCloseBtn: {
    padding: 4,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  viewerList: {
    maxHeight: 400,
  },
  screenItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    gap: 12,
  },
  screenItemIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default WelcomeScreen;

