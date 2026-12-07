import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  PanResponder,
  Image,
  ScrollView,
  TextInput,
  Animated,
  Easing,
  useWindowDimensions,
  StatusBar,
  FlatList,
  Modal,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Defs, RadialGradient, Rect, Stop, Circle } from 'react-native-svg';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';
import { useScreenNavBar } from '../../utils/navigationBarController';
import { fontFamilies } from '../../theme/typography';
import { UserProfileData } from '../auth/CompleteProfileScreen';
import { SideDrawer } from '../../components/navigation/SideDrawer';
import { CustomerBottomTabBar } from '../../components/navigation/CustomerBottomTabBar';
import { InviteFriendsModal } from '../../components/modals';
import { getLocationNameUrdu } from '../../data/locations';

export interface CustomerDashboardScreenProps {
  userProfile?: UserProfileData;
  onUpdateProfile?: (profile: UserProfileData) => void;
  onLogout?: () => void;
  onOpenWelcome?: () => void;
  onOpenSettings?: () => void;
  onOpenProfile?: () => void;
  onWorkerMode?: () => void;
  onOpenHelpCenter?: () => void;
  onOpenContactSupport?: () => void;
  onOpenNotifications?: () => void;
  onOpenSafety?: () => void;
  onOpenPostJob?: () => void;
  onReportIssue?: () => void;
  onOpenChat?: () => void;
  onOpenChatHistory?: () => void;
  onOpenMyJobs?: () => void;
  hasUnreadNotifications?: boolean;
  onOpenHowItWorks?: () => void;
  onOpenExploreServices?: () => void;
}

// 5 Main Services (3 Upper + 2 Lower) using official Red PNG icons
const DASHBOARD_SERVICES = [
  // 3 Upper (Top Row)
  {
    id: 'electrician',
    name: 'Electrician',
    nameUrdu: 'الیکٹریشن',
    icon: require('../../../assets/icons/service-electrician.png'),
  },
  {
    id: 'plumber',
    name: 'Plumber',
    nameUrdu: 'پلمبر',
    icon: require('../../../assets/icons/service-plumber.png'),
  },
  {
    id: 'ac-technician',
    name: 'AC Repair',
    nameUrdu: 'اے سی سروس',
    icon: require('../../../assets/icons/service-ac.png'),
  },
  // 2 Niche (Bottom Row)
  {
    id: 'carpenter',
    name: 'Carpenter',
    nameUrdu: 'کارپینٹر',
    icon: require('../../../assets/icons/service-carpenter.png'),
  },
  {
    id: 'painter',
    name: 'Painter',
    nameUrdu: 'رنگ و پینٹر',
    icon: require('../../../assets/icons/service-painter.png'),
  },
];

export const CustomerDashboardScreen: React.FC<CustomerDashboardScreenProps> = ({
  userProfile,
  onUpdateProfile,
  onLogout,
  onOpenWelcome,
  onOpenSettings,
  onOpenProfile,
  onWorkerMode,
  onOpenHelpCenter,
  onOpenContactSupport,
  onOpenNotifications,
  onOpenSafety,
  onOpenPostJob,
  onReportIssue,
  onOpenChat,
  onOpenChatHistory,
  onOpenMyJobs,
  hasUnreadNotifications = false,
  onOpenHowItWorks,
  onOpenExploreServices,
}) => {
  const { colors, isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const isUrdu = language === 'ur';
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  // Navigation Bar Controller
  useScreenNavBar(isDark ? '#121212' : '#FFFFFF', isDark ? 'light' : 'dark');

  // Side Drawer Open State
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isInviteFriendsModalOpen, setIsInviteFriendsModalOpen] = useState<boolean>(false);

  // First-time Post Job Instructions Modal State (Reset for user testing)
  const INSTRUCTIONS_KEY = '@sazgar_seen_post_job_instructions_v2';
  const [isInstructionsModalOpen, setIsInstructionsModalOpen] = useState<boolean>(false);
  const [hasSeenInstructions, setHasSeenInstructions] = useState<boolean>(false);

  useEffect(() => {
    // Reset previous seen keys so user can test the first-time modal immediately
    AsyncStorage.removeItem('@sazgar_seen_post_job_instructions_v1').catch(() => {});
    AsyncStorage.removeItem(INSTRUCTIONS_KEY).catch(() => {});
    setHasSeenInstructions(false);
  }, []);

  const handlePressBookWorker = () => {
    if (!hasSeenInstructions) {
      setIsInstructionsModalOpen(true);
    } else {
      onOpenPostJob?.();
    }
  };

  const handleContinueInstructions = async () => {
    try {
      await AsyncStorage.setItem(INSTRUCTIONS_KEY, 'true');
    } catch {}
    setHasSeenInstructions(true);
    setIsInstructionsModalOpen(false);
    onOpenPostJob?.();
  };

  // Left/Right-edge swipe to open side drawer on mobile touch devices
  const drawerPanResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        if (isRTL) {
          return gestureState.moveX > width - 60 && gestureState.dx < -20 && Math.abs(gestureState.dy) < 30;
        }
        return gestureState.moveX < 60 && gestureState.dx > 20 && Math.abs(gestureState.dy) < 30;
      },
      onPanResponderRelease: (_, gestureState) => {
        if (isRTL ? gestureState.dx < -35 : gestureState.dx > 35) {
          setIsDrawerOpen(true);
        }
      },
    })
  ).current;

  // Active Tab State (0: Home, 1: Bookings, 2: Messages, 3: Profile)
  const [activeTab, setActiveTab] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // User avatar resolver
  const avatarSource = useMemo(() => {
    if (userProfile?.avatarUri) {
      return { uri: userProfile.avatarUri };
    }
    if (userProfile?.avatarKey === 'worker') {
      return require('../../../assets/icons/worker.png');
    }
    if (userProfile?.avatarKey === 'customer') {
      return require('../../../assets/icons/customer.png');
    }
    return require('../../../assets/icons/customer.png');
  }, [userProfile]);

  const userName = userProfile?.name || 'Customer';
  const userCity = userProfile?.city || 'Lahore';
  const userProvince = userProfile?.province || 'Punjab';

  const locationUrdu = useMemo(
    () => getLocationNameUrdu(userCity, userProvince),
    [userCity, userProvince]
  );
  const displayLocation = isUrdu
    ? `${locationUrdu.cityUrdu}، ${locationUrdu.provinceUrdu}`
    : `${userCity}, ${userProvince}`;

  // Responsive breakpoints
  const isTablet = width > 550;
  const horizontalPadding = isTablet ? 28 : 18;

  // Responsive card width for 3 items per row in services grid
  const serviceCardWidth = useMemo(() => {
    const availableWidth = width - horizontalPadding * 2;
    // 3 items with 2 gaps of 10px each = 20px
    return Math.floor((availableWidth - 20) / 3);
  }, [width, horizontalPadding]);

  // Categories data
  const categories = [
    { id: '1', name: 'Electrician', icon: 'flash', color: '#EF4444' },
    { id: '2', name: 'Plumber', icon: 'water', color: '#0284C7' },
    { id: '3', name: 'AC Repair', icon: 'snow', color: '#0D9488' },
    { id: '4', name: 'Appliance', icon: 'construct', color: '#D97706' },
    { id: '5', name: 'Painter', icon: 'color-palette', color: '#8B5CF6' },
    { id: '6', name: 'Carpenter', icon: 'hammer', color: '#B45309' },
    { id: '7', name: 'Cleaning', icon: 'sparkles', color: '#059669' },
    { id: '8', name: 'Mechanic', icon: 'car-sport', color: '#475569' },
  ];

  // Top Verified Pros
  const topPros = [
    {
      id: 'p1',
      name: 'Muhammad Tariq',
      skill: 'Master Electrician',
      rating: '4.9',
      reviews: '128',
      jobs: '240+ jobs',
      avatar: require('../../../assets/icons/worker.png'),
      price: 'Rs. 500 Visit',
    },
    {
      id: 'p2',
      name: 'Usman Ali',
      skill: 'HVAC / AC Specialist',
      rating: '4.8',
      reviews: '94',
      jobs: '180+ jobs',
      avatar: require('../../../assets/icons/worker.png'),
      price: 'Rs. 600 Visit',
    },
    {
      id: 'p3',
      name: 'Nadeem Ahmed',
      skill: 'Sanitary & Plumber',
      rating: '4.9',
      reviews: '162',
      jobs: '310+ jobs',
      avatar: require('../../../assets/icons/worker.png'),
      price: 'Rs. 450 Visit',
    },
  ];

  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="dark-content"
      />

      {/* Left/Right Edge Swipe Zone for touch devices */}
      <View
        style={[
          styles.leftEdgeSwipeZone,
          isRTL ? { right: 0, left: undefined } : { left: 0, right: undefined },
        ]}
        {...drawerPanResponder.panHandlers}
      />

      {/* Main Dashboard Screen */}
      <View style={styles.dashboardWrapper}>
        {/* Top App Bar: Menu (Left/Right in RTL), App Logo (Center), Notification (Right/Left in RTL) */}
        <View
          style={[
            styles.topBar,
            {
              paddingTop: insets.top + 6,
              paddingHorizontal: horizontalPadding,
              backgroundColor: isDark ? '#111827' : '#FFFFFF',
              borderBottomColor: isDark ? '#1F2937' : '#F3F4F6',
              flexDirection: isRTL ? 'row-reverse' : 'row',
            },
          ]}
        >
          {/* Left: Menu Button */}
          <TouchableOpacity
            activeOpacity={0.6}
            hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
            onPress={() => setIsDrawerOpen(true)}
            style={styles.topBarActionBtn}
          >
            <Ionicons name="menu-outline" size={28} color={isDark ? '#FFFFFF' : '#111827'} />
          </TouchableOpacity>

          {/* Center: App Logo */}
          <View style={styles.topBarLogoContainer}>
            <Image
              source={require('../../../assets/logo/logo.png')}
              style={styles.topBarLogo}
              resizeMode="contain"
            />
          </View>

          {/* Right: Notification Icon (notifications-outline) */}
          <TouchableOpacity
            activeOpacity={0.7}
            hitSlop={{ top: 14, bottom: 14, left: 14, right: 14 }}
            onPress={() => onOpenNotifications?.()}
            style={styles.topBarActionBtn}
          >
            <View style={styles.notifIconWrap}>
              <Ionicons name="notifications-outline" size={26} color={isDark ? '#FFFFFF' : '#111827'} />
              {hasUnreadNotifications && <View style={styles.unreadDot} />}
            </View>
          </TouchableOpacity>
        </View>

        {/* Main Body ScrollView with Verified Experts Hero Banner & Services Grid */}
        <ScrollView
          style={{ flex: 1, backgroundColor: isDark ? '#111827' : '#FFFFFF' }}
          contentContainerStyle={{
            paddingBottom: insets.bottom + 95,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Hero Banner Card */}
          <View style={[styles.bannerSection, { paddingHorizontal: horizontalPadding }]}>
            <View
              style={[
                styles.heroBanner,
                { alignItems: isRTL ? 'flex-end' : 'flex-start' },
              ]}
            >
              {/* Subtle background decorative circle */}
              <View style={styles.bannerDecorCircle} />

              {/* Badge: VERIFIED EXPERTS / تصدیق شدہ ماہرین */}
              <View
                style={[
                  styles.bannerBadge,
                  { alignSelf: isRTL ? 'flex-end' : 'flex-start' },
                ]}
              >
                <AppText
                  variant="caption"
                  weight="bold"
                  color="#FFFFFF"
                  style={{ fontSize: 11, letterSpacing: isRTL ? 0 : 0.6 }}
                >
                  {isUrdu ? 'تصدیق شدہ ماہرین' : 'VERIFIED EXPERTS'}
                </AppText>
              </View>

              {/* Heading */}
              <AppText
                variant="h2"
                weight="bold"
                color="#FFFFFF"
                align={isRTL ? 'right' : 'left'}
                style={[
                  styles.bannerTitle,
                  { textAlign: isRTL ? 'right' : 'left', alignSelf: 'stretch' },
                ]}
              >
                {isUrdu
                  ? 'گھر بیٹھے فوری اور معیاری سروسز'
                  : 'Instant Home Services At Your Doorstep'}
              </AppText>

              {/* Description */}
              {isUrdu ? (
                <AppText
                  variant="bodySmall"
                  color="rgba(255, 255, 255, 0.94)"
                  align="right"
                  style={[
                    styles.bannerDesc,
                    { textAlign: 'right', alignSelf: 'stretch' },
                  ]}
                >
                  {locationUrdu.cityUrdu} میں تصدیق شدہ کاریگر، مناسب ریٹس اور{' '}
                  <AppText
                    variant="bodySmall"
                    weight="bold"
                    color="#FFFFFF"
                    style={{ writingDirection: 'ltr' }}
                  >
                    {'\u200E100%\u200E'}
                  </AppText>{' '}
                  تسلی بخش سروس گارنٹی۔
                </AppText>
              ) : (
                <AppText
                  variant="bodySmall"
                  color="rgba(255, 255, 255, 0.94)"
                  align="left"
                  style={[
                    styles.bannerDesc,
                    { textAlign: 'left', alignSelf: 'stretch' },
                  ]}
                >
                  {`Trained technicians, transparent rates & 100% guarantee across ${userCity}.`}
                </AppText>
              )}

              {/* Full Width Post A Job Button */}
              <TouchableOpacity
                activeOpacity={0.88}
                onPress={handlePressBookWorker}
                style={styles.fullWidthPostJobBtn}
              >
                <AppText
                  variant="bodyMedium"
                  weight="bold"
                  color="#DC2626"
                  style={{ fontSize: 15 }}
                >
                  {isUrdu ? 'کاریگر بک کریں' : 'Book a Worker'}
                </AppText>
              </TouchableOpacity>
            </View>
          </View>

          {/* Services Section Underneath Card: 3 Upper + 2 Niche + 1 More Button */}
          <View style={[styles.servicesSection, { paddingHorizontal: horizontalPadding }]}>
            <View
              style={[
                styles.servicesHeaderRow,
                { flexDirection: isRTL ? 'row-reverse' : 'row' },
              ]}
            >
              <AppText
                variant="bodyLarge"
                weight="bold"
                color={isDark ? '#FFFFFF' : '#111827'}
                style={{ fontSize: 16 }}
              >
                {isUrdu ? 'ہماری مقبول سروسز' : 'Popular Services'}
              </AppText>
            </View>

            {/* 3x2 Responsive Grid: 3 Upper, 2 Lower, 1 More Button */}
            <View
              style={[
                styles.servicesGrid,
                { flexDirection: isRTL ? 'row-reverse' : 'row' },
              ]}
            >
              {/* 5 Primary Services */}
              {DASHBOARD_SERVICES.map((svc) => (
                <TouchableOpacity
                  key={svc.id}
                  activeOpacity={0.82}
                  onPress={handlePressBookWorker}
                  style={[
                    styles.serviceCard,
                    {
                      width: serviceCardWidth,
                      backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                      borderColor: isDark ? '#374151' : '#E5E7EB',
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.serviceIconWrap,
                      {
                        backgroundColor: isDark
                          ? 'rgba(220, 38, 38, 0.12)'
                          : '#FEF2F2',
                      },
                    ]}
                  >
                    <Image
                      source={svc.icon}
                      style={styles.serviceIconImg}
                      resizeMode="contain"
                    />
                  </View>
                  <AppText
                    variant="caption"
                    weight="bold"
                    color={isDark ? '#FFFFFF' : '#111827'}
                    align="center"
                    numberOfLines={1}
                    style={styles.serviceNameText}
                  >
                    {isUrdu ? svc.nameUrdu : svc.name}
                  </AppText>
                </TouchableOpacity>
              ))}

              {/* 6th Slot: End 'More' Button */}
              <TouchableOpacity
                activeOpacity={0.82}
                onPress={() => (onOpenExploreServices ? onOpenExploreServices() : handlePressBookWorker())}
                style={[
                  styles.serviceCard,
                  styles.moreServiceCard,
                  {
                    width: serviceCardWidth,
                    backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                    borderColor: isDark ? '#374151' : '#E5E7EB',
                  },
                ]}
              >
                <View
                  style={[
                    styles.serviceIconWrap,
                    {
                      backgroundColor: isDark
                        ? 'rgba(220, 38, 38, 0.14)'
                        : '#FEE2E2',
                    },
                  ]}
                >
                  <Image
                    source={require('../../../assets/icons/more-search.png')}
                    style={[styles.serviceIconImg, { tintColor: '#DC2626' }]}
                    resizeMode="contain"
                  />
                </View>
                <AppText
                  variant="caption"
                  weight="bold"
                  color="#DC2626"
                  align="center"
                  numberOfLines={1}
                  style={styles.serviceNameText}
                >
                  {isUrdu ? 'مزید خدمات' : 'More'}
                </AppText>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Unified Bottom Tab Bar */}
        <CustomerBottomTabBar
          activeTab={activeTab === 0 ? 'home' : activeTab === 1 ? 'myjobs' : 'home'}
          onPressHome={() => setActiveTab(0)}
          onPressMyJobs={() => (onOpenMyJobs ? onOpenMyJobs() : setActiveTab(1))}
          onPressPostJob={() => onOpenPostJob?.()}
          onPressChat={() => (onOpenChat ? onOpenChat() : onOpenHelpCenter?.())}
          onPressProfile={() => onOpenProfile?.()}
        />
      </View>

      {/* Side Menu Drawer */}
      <SideDrawer
        visible={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        userProfile={userProfile}
        onNavigateTab={(tabIndex) => setActiveTab(tabIndex)}
        onWorkerMode={() => {
          setIsDrawerOpen(false);
          onWorkerMode?.();
        }}
        onLogout={onLogout}
        onSettings={() => {
          setIsDrawerOpen(false);
          onOpenSettings?.();
        }}
        onBookingHistory={() => {
          setIsDrawerOpen(false);
          setActiveTab(1);
        }}
        onProfile={() => {
          setIsDrawerOpen(false);
          onOpenProfile?.();
        }}
        onPostJob={() => {
          setIsDrawerOpen(false);
          onOpenPostJob?.();
        }}
        onActiveJobs={() => {
          setIsDrawerOpen(false);
          if (onOpenMyJobs) {
            onOpenMyJobs();
          } else {
            setActiveTab(1);
          }
        }}
        onHelpCenter={() => {
          setIsDrawerOpen(false);
          onOpenHelpCenter?.();
        }}
        onContactSupport={() => {
          setIsDrawerOpen(false);
          onOpenContactSupport?.();
        }}
        onNotifications={() => {
          setIsDrawerOpen(false);
          onOpenNotifications?.();
        }}
        onSafetyCenter={() => {
          setIsDrawerOpen(false);
          onOpenSafety?.();
        }}
        onInviteFriends={() => {
          setIsDrawerOpen(false);
          setTimeout(() => {
            setIsInviteFriendsModalOpen(true);
          }, 120);
        }}
        onReportIssue={() => {
          setIsDrawerOpen(false);
          onReportIssue?.();
        }}
        onChatHistory={() => {
          setIsDrawerOpen(false);
          onOpenChatHistory?.();
        }}
        onOpenHowItWorks={() => {
          setIsDrawerOpen(false);
          onOpenHowItWorks?.();
        }}
        onExploreServices={() => {
          setIsDrawerOpen(false);
          if (onOpenExploreServices) {
            onOpenExploreServices();
          } else {
            handlePressBookWorker();
          }
        }}
      />

      {/* Invite Friends & Earn Modal */}
      <InviteFriendsModal
        visible={isInviteFriendsModalOpen}
        onClose={() => setIsInviteFriendsModalOpen(false)}
      />

      {/* First-time Post Job Instructions Bottom Sheet Modal */}
      <Modal
        visible={isInstructionsModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setIsInstructionsModalOpen(false)}
        statusBarTranslucent
      >
        <View style={styles.instructionsModalOverlay}>
          <Pressable
            style={styles.instructionsBackdropDismiss}
            onPress={() => setIsInstructionsModalOpen(false)}
          />
          <View
            style={[
              styles.instructionsSheet,
              {
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                paddingTop: 20,
                paddingBottom: Math.max(insets.bottom + 16, 24),
              },
            ]}
          >
            {/* Header */}
            <View
              style={[
                styles.instructionsHeader,
                { alignItems: isRTL ? 'flex-end' : 'flex-start' },
              ]}
            >
              <View
                style={[
                  styles.instructionsBadge,
                  { alignSelf: isRTL ? 'flex-end' : 'flex-start' },
                ]}
              >
                <AppText
                  variant="caption"
                  weight="bold"
                  color="#DC2626"
                  style={{ fontSize: 11 }}
                >
                  {isUrdu ? 'آسان رہنمائی' : 'QUICK GUIDE'}
                </AppText>
              </View>

              <AppText
                variant="h3"
                weight="bold"
                color={isDark ? '#FFFFFF' : '#111827'}
                style={[
                  styles.instructionsTitle,
                  { textAlign: isRTL ? 'right' : 'left', alignSelf: 'stretch' },
                ]}
              >
                {isUrdu ? 'کاریگر بک کرنے کا طریقہ' : 'How to Book a Worker'}
              </AppText>

              <AppText
                variant="bodySmall"
                color={isDark ? '#9CA3AF' : '#6B7280'}
                style={[
                  styles.instructionsSubtitle,
                  { textAlign: isRTL ? 'right' : 'left', alignSelf: 'stretch' },
                ]}
              >
                {isUrdu
                  ? 'صرف 4 آسان مراحل میں تصدیق شدہ کاریگر حاصل کریں'
                  : 'Get verified professionals at your doorstep in 4 simple steps'}
              </AppText>
            </View>

            {/* Steps Container (No icons, English digits 1,2,3,4 on the right in Urdu) */}
            <View style={styles.instructionsStepsList}>
              {[
                {
                  step: 1,
                  titleUrdu: 'مطلوبہ سروس منتخب کریں',
                  titleEn: 'Choose Service',
                  descUrdu: 'پلمبر، الیکٹریشن، کارپینٹر یا اپنی ضرورت کی کیٹیگری منتخب کریں۔',
                  descEn: 'Select the required category (plumbing, electrical, etc).',
                },
                {
                  step: 2,
                  titleUrdu: 'کام کی تفصیل بتائیں',
                  titleEn: 'Describe the Task',
                  descUrdu: 'مسئلہ مختصر لکھیں، چاہیں تو تصویر یا وائس میسج منسلک کریں۔',
                  descEn: 'Explain your requirement and attach photos or voice note.',
                },
                {
                  step: 3,
                  titleUrdu: 'تاریخ، وقت اور پتہ درج کریں',
                  titleEn: 'Schedule & Location',
                  descUrdu: 'اپنی سہولت کی تاریخ، وقت اور سروس کا درست پتہ منتخب کریں۔',
                  descEn: 'Set preferred visit date, convenient time and address.',
                },
                {
                  step: 4,
                  titleUrdu: 'جاب پوسٹ اور پیشکشیں وصول کریں',
                  titleEn: 'Post & Receive Offers',
                  descUrdu: 'جاب پوسٹ ہوتے ہی قریبی تصدیق شدہ ماہرین سے رابطہ کریں۔',
                  descEn: 'Post your job and connect directly with verified experts.',
                },
              ].map((item, idx) => (
                <View
                  key={item.step}
                  style={[
                    styles.instructionStepRow,
                    {
                      flexDirection: isRTL ? 'row-reverse' : 'row',
                      borderBottomWidth: idx === 3 ? 0 : 1,
                      borderBottomColor: isDark ? '#374151' : '#F3F4F6',
                    },
                  ]}
                >
                  {/* Step Number Badge (1, 2, 3, 4) - Positioned on right side in Urdu RTL mode */}
                  <View
                    style={[
                      styles.instructionStepNumberBadge,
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
                      style={{ fontSize: 15 }}
                    >
                      {item.step}
                    </AppText>
                  </View>

                  <View
                    style={[
                      styles.instructionStepTextCol,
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
                        fontSize: 14.5,
                        textAlign: isRTL ? 'right' : 'left',
                        marginBottom: 2,
                      }}
                    >
                      {isUrdu ? item.titleUrdu : item.titleEn}
                    </AppText>
                    <AppText
                      variant="caption"
                      color={isDark ? '#9CA3AF' : '#6B7280'}
                      style={{
                        fontSize: 12,
                        lineHeight: 17,
                        textAlign: isRTL ? 'right' : 'left',
                      }}
                    >
                      {isUrdu ? item.descUrdu : item.descEn}
                    </AppText>
                  </View>
                </View>
              ))}
            </View>

            {/* Bottom Continue Button */}
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={handleContinueInstructions}
              style={styles.instructionContinueBtn}
            >
              <AppText
                variant="bodyLarge"
                weight="bold"
                color="#FFFFFF"
                style={{ fontSize: 16 }}
              >
                {isUrdu ? 'جاری رکھیں' : 'Continue'}
              </AppText>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    position: 'relative',
  },
  leftEdgeSwipeZone: {
    position: 'absolute',
    top: 75,
    bottom: 0,
    left: 0,
    width: 25,
    zIndex: 50,
  },
  dashboardWrapper: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 10,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  topBarActionBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
  topBarLogoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  topBarLogo: {
    width: 125,
    height: 38,
  },
  notifIconWrap: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifBellIcon: {
    width: 25,
    height: 25,
  },
  unreadDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#DC2626',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  greetingRedBoxWrapper: {
    paddingTop: 12,
    paddingBottom: 14,
  },
  greetingRedBox: {
    backgroundColor: '#DC2626',
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    elevation: 6,
  },
  redBoxDecorCircle: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  avatarCol: {
    alignItems: 'center',
    marginRight: 16,
  },
  avatarWrap: {
    position: 'relative',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.22,
    shadowRadius: 5,
    elevation: 4,
  },
  avatarImg: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#F3F4F6',
    borderWidth: 2.5,
    borderColor: '#FFFFFF',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#10B981',
    borderWidth: 2.5,
    borderColor: '#FFFFFF',
  },
  ratingBadgeUnderPhoto: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 6,
  },
  ratingScore: {
    fontSize: 11.5,
    includeFontPadding: false,
    color: '#FFFFFF',
  },
  jobsCount: {
    fontSize: 11,
    includeFontPadding: false,
    color: 'rgba(255, 255, 255, 0.88)',
  },
  headerTextWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  greetingSubText: {
    fontSize: 12.5,
    color: 'rgba(255, 255, 255, 0.88)',
    marginBottom: 2,
  },
  userNameText: {
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.3,
    color: '#FFFFFF',
    marginBottom: 3,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  customLocationIcon: {
    width: 13,
    height: 13,
    marginRight: 4,
  },
  locationText: {
    fontSize: 12,
    color: '#FFFFFF',
  },
  ratingRowUnderLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  scrollContent: {
    paddingTop: 4,
  },
  searchSection: {
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: '#E5E7EB',
    paddingHorizontal: 14,
    height: 48,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: 14,
    color: '#111827',
    fontFamily: fontFamilies.regular,
  },
  filterBtn: {
    backgroundColor: '#DC2626',
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerSection: {
    paddingTop: 16,
    paddingBottom: 16,
  },
  heroBanner: {
    backgroundColor: '#DC2626',
    borderRadius: 14,
    padding: 18,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    elevation: 5,
  },
  bannerDecorCircle: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  bannerBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 10,
  },
  bannerTitle: {
    fontSize: 20,
    lineHeight: 27,
    marginBottom: 6,
  },
  bannerDesc: {
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 14,
  },
  fullWidthPostJobBtn: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },
  bannerCtaBtn: {
    backgroundColor: '#FFFFFF',
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  sectionContainer: {
    marginBottom: 22,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  servicesSection: {
    marginTop: 20,
    marginBottom: 10,
  },
  servicesHeaderRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  servicesGrid: {
    flexWrap: 'wrap',
    gap: 10,
  },
  serviceCard: {
    borderRadius: 8,
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1.5 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 2,
  },
  moreServiceCard: {
    borderWidth: 1,
  },
  serviceIconWrap: {
    width: 58,
    height: 58,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  serviceIconImg: {
    width: 44,
    height: 44,
  },
  serviceNameText: {
    fontSize: 12.5,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  categoryCard: {
    width: '23%',
    alignItems: 'center',
    marginBottom: 6,
  },
  categoryIconCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  categoryName: {
    textAlign: 'center',
    fontSize: 11.5,
  },
  proList: {
    gap: 12,
  },
  proCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1.2,
    borderColor: '#E5E7EB',
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  proAvatarWrap: {
    marginRight: 12,
  },
  proAvatarImg: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F3F4F6',
  },
  proInfoCol: {
    flex: 1,
  },
  proNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  proStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  proActionCol: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginLeft: 8,
  },
  bookSmallBtn: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginTop: 4,
  },
  redOverlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 99999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlayCenterContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandPillGlow: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },
  overlayLogo: {
    width: 140,
    height: 50,
  },
  floatingReplayBtn: {
    position: 'absolute',
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#DC2626',
    paddingVertical: 7,
    paddingHorizontal: 13,
    borderRadius: 20,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 8,
    zIndex: 9999,
  },
  floatingReplayText: {
    includeFontPadding: false,
    fontSize: 12,
  },
  instructionsModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-end',
  },
  instructionsBackdropDismiss: {
    flex: 1,
  },
  instructionsSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 20,
  },
  instructionsSheetHandle: {
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D1D5DB',
    alignSelf: 'center',
    marginBottom: 16,
  },
  instructionsHeader: {
    marginBottom: 14,
  },
  instructionsBadge: {
    alignItems: 'center',
    backgroundColor: 'rgba(220, 38, 38, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 8,
  },
  instructionsTitle: {
    fontSize: 19,
    lineHeight: 25,
    marginBottom: 4,
  },
  instructionsSubtitle: {
    fontSize: 12.5,
    lineHeight: 18,
  },
  instructionsStepsList: {
    marginBottom: 18,
  },
  instructionStepRow: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  instructionStepNumberBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  instructionStepIconBox: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  instructionStepTextCol: {
    flex: 1,
  },
  instructionContinueBtn: {
    width: '100%',
    backgroundColor: '#DC2626',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 6,
    elevation: 4,
  },
});

export default CustomerDashboardScreen;
