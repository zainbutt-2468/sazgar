import React, { useEffect, useRef, useState, useMemo } from 'react';
import {
  View,
  StyleSheet,
  Pressable,
  TouchableOpacity,
  Image,
  Animated,
  Easing,
  useWindowDimensions,
  Modal,
  Platform,
  PanResponder,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from '../ui/Text';
import { useLanguage } from '../../i18n/LanguageContext';
import { useTheme } from '../../theme/ThemeContext';
import { useToast } from '../ui/Toast';
import { UserProfileData } from '../../screens/auth/CompleteProfileScreen';
import { InviteFriendsModal } from '../modals/InviteFriendsModal';
import { getLocationNameUrdu } from '../../data/locations';

export interface SideDrawerProps {
  visible: boolean;
  onClose: () => void;
  userProfile?: UserProfileData;
  onNavigateTab?: (tabIndex: number) => void;
  onWorkerMode?: () => void;
  onLogout?: () => void;
  onSettings?: () => void;
  onBookingHistory?: () => void;
  onProfile?: () => void;
  onPostJob?: () => void;
  onActiveJobs?: () => void;
  onHelpCenter?: () => void;
  onContactSupport?: () => void;
  onInviteFriends?: () => void;
  onSafetyCenter?: () => void;
  onFavoriteWorkers?: () => void;
  onNotifications?: () => void;
  onReportIssue?: () => void;
  onChatHistory?: () => void;
  onOpenHowItWorks?: () => void;
  onExploreServices?: () => void;
}

interface DrawerMenuItem {
  id: string;
  label: string;
  labelUr: string;
  imageSource?: any;
  iconName?: string;
  badge?: string;
  flipInRTL?: boolean;
  onPress: () => void;
}

export const SideDrawer: React.FC<SideDrawerProps> = ({
  visible,
  onClose,
  userProfile,
  onNavigateTab,
  onWorkerMode,
  onLogout,
  onSettings,
  onBookingHistory,
  onProfile,
  onPostJob,
  onActiveJobs,
  onHelpCenter,
  onContactSupport,
  onInviteFriends,
  onSafetyCenter,
  onFavoriteWorkers,
  onNotifications,
  onReportIssue,
  onChatHistory,
  onOpenHowItWorks,
  onExploreServices,
}) => {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const { showToast } = useToast();
  const isUrdu = language === 'ur';

  // Comfortable drawer width (~74% width, max 285px)
  const drawerWidth = Math.min((width || 360) * 0.74, 285);

  const isWeb = Platform.OS === 'web';
  const useNativeDriver = false;

  // Animations & State
  const animValue = useRef(new Animated.Value(0)).current;
  const [modalVisible, setModalVisible] = useState(visible);
  const [internalInviteModal, setInternalInviteModal] = useState<boolean>(false);

  const userName = userProfile?.name || 'Muhammad Ali';
  const userCity = userProfile?.city || 'Lahore';
  const userProvince = userProfile?.province || 'Punjab';

  const locationUrdu = useMemo(
    () => getLocationNameUrdu(userCity, userProvince),
    [userCity, userProvince]
  );
  const displayLocation = isUrdu
    ? `${locationUrdu.cityUrdu}، ${locationUrdu.provinceUrdu}`
    : `${userCity}, ${userProvince}`;

  const avatarSource = userProfile?.avatarUri
    ? { uri: userProfile.avatarUri }
    : require('../../../assets/icons/customer.png');

  useEffect(() => {
    if (visible) {
      setModalVisible(true);
      animValue.setValue(0);
      Animated.timing(animValue, {
        toValue: 1,
        duration: 250,
        easing: Easing.out(Easing.cubic),
        useNativeDriver,
      }).start();
    } else {
      Animated.timing(animValue, {
        toValue: 0,
        duration: 200,
        easing: Easing.in(Easing.cubic),
        useNativeDriver,
      }).start(() => {
        setModalVisible(false);
      });
    }
  }, [visible]);

  const handleClose = (callback?: () => void) => {
    Animated.timing(animValue, {
      toValue: 0,
      duration: 260,
      easing: Easing.inOut(Easing.cubic),
      useNativeDriver,
    }).start(() => {
      setModalVisible(false);
      onClose();
      if (callback) {
        callback();
      }
    });
  };

  const isRTLRef = useRef(isRTL);
  useEffect(() => {
    isRTLRef.current = isRTL;
  }, [isRTL]);

  // Swipe to close drawer gesture (Swipe left in LTR, Swipe right in RTL)
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        if (isRTLRef.current) {
          return gestureState.dx > 15 && Math.abs(gestureState.dy) < 25;
        }
        return gestureState.dx < -15 && Math.abs(gestureState.dy) < 25;
      },
      onPanResponderRelease: (_, gestureState) => {
        if (isRTLRef.current) {
          if (gestureState.dx > 30) {
            handleClose();
          }
        } else {
          if (gestureState.dx < -30) {
            handleClose();
          }
        }
      },
    })
  ).current;

  interface MenuCategory {
    key: string;
    title: string;
    titleUr: string;
    items: DrawerMenuItem[];
  }

  // The 3 menu categories requested by user
  const menuCategories: MenuCategory[] = [
    {
      key: 'jobs_bookings',
      title: 'JOBS & BOOKINGS',
      titleUr: 'جابز اور بکنگز',
      items: [
        {
          id: 'explore_services',
          label: 'Explore Services',
          labelUr: 'سروسز تلاش کریں',
          imageSource: require('../../../assets/icons/explore-search.png'),
          flipInRTL: true,
          onPress: () => {
            if (onExploreServices) {
              onExploreServices();
            } else if (onNavigateTab) {
              onNavigateTab(0);
            }
          },
        },
        {
          id: 'post_job',
          label: 'Post a Job',
          labelUr: 'جاب پوسٹ کریں',
          imageSource: require('../../../assets/icons/post-job.png'),
          onPress: () => {
            if (onPostJob) {
              onPostJob();
            } else {
              showToast({
                type: 'info',
                title: isUrdu ? 'جاب پوسٹ کریں' : 'Post a Job',
                message: isUrdu ? 'نئی سروس بکنگ یا جاب پوسٹ کریں' : 'Post a new custom service job',
              });
            }
          },
        },
        {
          id: 'my_jobs',
          label: 'My Jobs',
          labelUr: 'میری جابز',
          imageSource: require('../../../assets/icons/tab-myjobs.png'),
          badge: '2',
          onPress: () => {
            if (onActiveJobs) {
              onActiveJobs();
            } else if (onNavigateTab) {
              onNavigateTab(1);
            } else {
              showToast({
                type: 'info',
                title: isUrdu ? 'میری جابز' : 'My Jobs',
                message: isUrdu ? '2 جابز پر کام جاری ہے' : '2 active jobs currently in progress',
              });
            }
          },
        },
        {
          id: 'chat_history',
          label: 'Chat History',
          labelUr: 'چیٹ ہسٹری',
          imageSource: require('../../../assets/icons/tab-chat.png'),
          onPress: () => {
            if (onChatHistory) {
              onChatHistory();
            } else {
              showToast({
                type: 'info',
                title: isUrdu ? 'چیٹ ہسٹری' : 'Chat History',
                message: isUrdu ? 'مکمل شدہ جابز کی چیٹس' : 'Completed jobs chat history',
              });
            }
          },
        },
      ],
    },
    {
      key: 'account_preferences',
      title: 'ACCOUNT & SETTINGS',
      titleUr: 'اکاؤنٹ اور سیٹنگز',
      items: [
        {
          id: 'how_it_works',
          label: 'How It Works',
          labelUr: 'ایپ کا طریقہ کار',
          imageSource: require('../../../assets/icons/how-it-works.png'),
          onPress: () => {
            onOpenHowItWorks?.();
          },
        },
        {
          id: 'profile',
          label: 'My Profile',
          labelUr: 'میری پروفائل',
          imageSource: require('../../../assets/icons/my-profile.png'),
          onPress: () => {
            if (onProfile) {
              onProfile();
            } else {
              showToast({
                type: 'info',
                title: isUrdu ? 'پروفائل' : 'My Profile',
                message: isUrdu ? 'پروفائل تفصیلات اور ترتیبات' : 'Profile details and settings',
              });
            }
          },
        },
        {
          id: 'settings',
          label: 'Settings',
          labelUr: 'ترتیبات',
          imageSource: require('../../../assets/icons/setting-gear.png'),
          onPress: () => {
            onSettings?.();
          },
        },
        {
          id: 'notifications',
          label: 'Notifications',
          labelUr: 'اطلاعات',
          iconName: 'notifications-outline',
          badge: '3',
          onPress: () => {
            if (onNotifications) {
              onNotifications();
            } else {
              showToast({
                type: 'info',
                title: isUrdu ? 'اطلاعات' : 'Notifications',
                message: isUrdu ? 'تمام اہم نوٹیفیکیشنز یہاں ہیں' : 'All your latest notifications',
              });
            }
          },
        },
      ],
    },
    {
      key: 'help_community',
      title: 'HELP & COMMUNITY',
      titleUr: 'معاونت اور کمیونٹی',
      items: [
        {
          id: 'help_center',
          label: 'Help Center',
          labelUr: 'ہیلپ سینٹر',
          imageSource: require('../../../assets/icons/help-center.png'),
          onPress: () => {
            if (onHelpCenter) {
              onHelpCenter();
            } else {
              showToast({
                type: 'info',
                title: isUrdu ? 'ہیلپ سینٹر' : 'Help Center',
                message: isUrdu ? 'ہیلپ اور عمومی سوالات' : 'Help Center & FAQs',
              });
            }
          },
        },
        {
          id: 'contact_support',
          label: 'Contact Support',
          labelUr: 'رابطہ سپورٹ',
          imageSource: require('../../../assets/icons/support-headset.png'),
          onPress: () => {
            if (onContactSupport) {
              onContactSupport();
            } else {
              showToast({
                type: 'info',
                title: isUrdu ? 'رابطہ سپورٹ' : 'Contact Support',
                message: isUrdu ? 'ہماری سپورٹ ٹیم 24/7 دستیاب ہے' : '24/7 dedicated customer helpline',
              });
            }
          },
        },
        {
          id: 'safety_center',
          label: 'Safety Center',
          labelUr: 'تحفظ سینٹر',
          imageSource: require('../../../assets/icons/privacy-shield.png'),
          onPress: () => {
            if (onSafetyCenter) {
              onSafetyCenter();
            } else {
              showToast({
                type: 'info',
                title: isUrdu ? 'تحفظ سینٹر' : 'Safety Center',
                message: isUrdu
                  ? 'سازگار تصدیق شدہ ورکرز اور محفوظ سروس کی گارنٹی'
                  : 'Sazgar verified workers & 100% service guarantee',
              });
            }
          },
        },
        {
          id: 'invite_friends',
          label: 'Invite Friends',
          labelUr: 'دوستوں کو مدعو کریں',
          imageSource: require('../../../assets/icons/invite-friends.png'),
          onPress: () => {
            if (onInviteFriends) {
              onInviteFriends();
            } else {
              setInternalInviteModal(true);
            }
          },
        },
      ],
    },
  ];

  if (!modalVisible && !internalInviteModal) {
    return null;
  }

  const translateX = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: isRTL ? [drawerWidth, 0] : [-drawerWidth, 0],
  });

  const backdropOpacity = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.55],
  });

  const drawerContent = (
    <View style={[StyleSheet.absoluteFill, styles.overlayWrapper]}>
      {/* Dimmed Backdrop */}
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={() => handleClose()}
      >
        <Animated.View
          style={[
            styles.backdrop,
            {
              opacity: backdropOpacity,
            },
          ]}
        />
      </Pressable>

      {/* Sliding Side Drawer Panel */}
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.drawerContainer,
          isRTL
            ? {
                right: 0,
                left: undefined,
                borderTopLeftRadius: 20,
                borderBottomLeftRadius: 20,
                borderTopRightRadius: 0,
                borderBottomRightRadius: 0,
                shadowOffset: { width: -4, height: 0 },
              }
            : {
                left: 0,
                right: undefined,
                borderTopRightRadius: 20,
                borderBottomRightRadius: 20,
                borderTopLeftRadius: 0,
                borderBottomLeftRadius: 0,
                shadowOffset: { width: 4, height: 0 },
              },
          {
            width: drawerWidth,
            transform: [{ translateX }],
            backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
          },
        ]}
      >
        {/* Drawer Header with User Card */}
        <View style={[styles.drawerHeader, { paddingTop: insets.top + 12 }]}>
          {/* Top Row: Sazgar Logo & Clean Borderless Close Button */}
          <View style={[styles.headerTopRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <Image
              source={require('../../../assets/icons/sazgar-drawer-logo.png')}
              style={styles.drawerLogo}
              resizeMode="contain"
            />
            <Pressable
              onPress={() => handleClose()}
              hitSlop={16}
              style={({ pressed }) => [
                styles.closeBtn,
                { opacity: pressed ? 0.6 : 1 },
              ]}
            >
              <Ionicons name="close" size={26} color="#FFFFFF" />
            </Pressable>
          </View>

          {/* User Profile Card inside Red Header (Clickable to open My Profile) */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              handleClose(() => {
                onProfile?.();
              });
            }}
            style={[styles.userProfileRow, { flexDirection: 'row' }]}
          >
            <View style={[styles.avatarWrap, { marginRight: 12, marginLeft: 0 }]}>
              <Image source={avatarSource} style={styles.avatarImg} resizeMode="cover" />
              <View style={styles.onlineDot} />
            </View>
            <View style={[styles.userMetaWrap, { alignItems: 'flex-start' }]}>
              <AppText variant="bodyLarge" weight="bold" color="#FFFFFF" numberOfLines={1} align="left" style={{ textAlign: 'left' }}>
                {userName}
              </AppText>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 1 }}>
                <Image
                  source={require('../../../assets/icons/city-pin.png')}
                  style={{ width: 11, height: 11, tintColor: '#FFFFFF', resizeMode: 'contain' }}
                />
                <AppText variant="caption" weight="medium" color="rgba(255, 255, 255, 0.9)" align="left" style={{ marginLeft: 3, fontSize: 11.5, textAlign: 'left' }}>
                  {displayLocation}
                </AppText>
              </View>
              <View style={[styles.ratingRow, { flexDirection: 'row' }]}>
                <Ionicons name="star" size={11} color="#FBBF24" />
                <AppText variant="caption" weight="bold" color="#FFFFFF" style={{ marginHorizontal: 3, fontSize: 11 }}>
                  4.9
                </AppText>
                <AppText variant="caption" weight="regular" color="rgba(255, 255, 255, 0.85)" style={{ fontSize: 10.5 }}>
                  {isUrdu ? '(32 جابز)' : '(32 jobs)'}
                </AppText>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Scrollable Menu Items grouped by Category */}
        <ScrollView
          style={styles.menuScrollView}
          contentContainerStyle={styles.menuContent}
          showsVerticalScrollIndicator={false}
          bounces={true}
        >
          {menuCategories.map((category, catIdx) => (
            <View key={category.key} style={styles.categoryContainer}>
              {/* Category Header */}
              <View style={[styles.categoryHeaderWrap, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                <AppText
                  variant="caption"
                  weight="bold"
                  color={isDark ? '#9CA3AF' : '#6B7280'}
                  style={[
                    styles.categoryTitleText,
                    { textAlign: isRTL ? 'right' : 'left' },
                  ]}
                >
                  {isUrdu ? category.titleUr : category.title}
                </AppText>
              </View>

              {/* Category Items */}
              {category.items.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.6}
                  onPress={() => {
                    handleClose(() => {
                      item.onPress();
                    });
                  }}
                  style={[
                    styles.menuItemRow,
                    {
                      flexDirection: isRTL ? 'row-reverse' : 'row',
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.menuItemLeft,
                      {
                        flexDirection: isRTL ? 'row-reverse' : 'row',
                      },
                    ]}
                  >
                    <View style={styles.iconBox}>
                      {item.imageSource ? (
                        <Image
                          source={item.imageSource}
                          style={[
                            styles.menuItemImage,
                            { tintColor: isDark ? '#FFFFFF' : '#111827' },
                            item.flipInRTL && isRTL ? { transform: [{ scaleX: -1 }] } : null,
                          ]}
                          resizeMode="contain"
                        />
                      ) : (
                        <Ionicons
                          name={item.iconName as any}
                          size={22}
                          color={isDark ? '#FFFFFF' : '#111827'}
                        />
                      )}
                    </View>
                    <AppText
                      variant="bodyLarge"
                      weight="semiBold"
                      color={isDark ? '#F3F4F6' : '#111827'}
                      style={[
                        styles.menuItemLabel,
                        isRTL
                          ? { marginRight: 12, textAlign: 'right' }
                          : { marginLeft: 12, textAlign: 'left' },
                      ]}
                      numberOfLines={1}
                    >
                      {isUrdu ? item.labelUr : item.label}
                    </AppText>
                  </View>

                  {item.badge ? (
                    <View style={styles.badgeWrap}>
                      <AppText variant="caption" weight="bold" color="#FFFFFF" style={styles.badgeText}>
                        {item.badge}
                      </AppText>
                    </View>
                  ) : null}
                </TouchableOpacity>
              ))}

              {/* Category Divider */}
              {catIdx < menuCategories.length - 1 && (
                <View
                  style={[
                    styles.categoryDivider,
                    { backgroundColor: isDark ? '#374151' : '#F3F4F6' },
                  ]}
                />
              )}
            </View>
          ))}
        </ScrollView>

        {/* Drawer Footer with Worker Mode Button */}
        <View
          style={[
            styles.drawerFooter,
            {
              paddingBottom: Math.max(insets.bottom, 16),
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              borderTopColor: isDark ? '#374151' : '#F3F4F6',
            },
          ]}
        >
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => {
              handleClose();
              onWorkerMode?.();
            }}
            style={styles.workerModeBtn}
          >
            <AppText variant="bodyLarge" weight="bold" color="#FFFFFF" align="center" style={{ fontSize: 16 }}>
              {isUrdu ? 'ورکر موڈ' : 'Worker Mode'}
            </AppText>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );

  return (
    <>
      {modalVisible ? drawerContent : null}
      <InviteFriendsModal
        visible={internalInviteModal}
        onClose={() => setInternalInviteModal(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  overlayWrapper: {
    zIndex: 999999,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#000000',
    zIndex: 9998,
  },
  drawerContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
    zIndex: 9999,
    shadowColor: '#000000',
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 20,
    overflow: 'hidden',
  },
  drawerHeader: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 16,
    paddingBottom: 18,
  },
  headerTopRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  drawerLogo: {
    width: 90,
    height: 27,
  },
  closeBtn: {
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userProfileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWrap: {
    position: 'relative',
    marginRight: 12,
  },
  avatarImg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F3F4F6',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  userMetaWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  menuScrollView: {
    flex: 1,
  },
  menuContent: {
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 20,
  },
  categoryContainer: {
    marginBottom: 4,
  },
  categoryHeaderWrap: {
    paddingHorizontal: 8,
    paddingTop: 8,
    paddingBottom: 4,
  },
  categoryTitleText: {
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  categoryDivider: {
    height: 1,
    marginHorizontal: 8,
    marginVertical: 6,
  },
  menuItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8.5,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginVertical: 1,
  },
  menuItemLeft: {
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
  },
  iconBox: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuItemImage: {
    width: 22,
    height: 22,
  },
  menuItemLabel: {
    fontSize: 15,
    lineHeight: 20,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  badgeWrap: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 7,
    paddingVertical: 1.5,
    borderRadius: 10,
    minWidth: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 11,
    includeFontPadding: false,
  },
  drawerFooter: {
    paddingHorizontal: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    backgroundColor: '#FFFFFF',
  },
  workerModeBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#DC2626',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.22,
    shadowRadius: 6,
    elevation: 3,
  },
});

export default SideDrawer;

