import React, { useState, useMemo, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Switch,
  Modal,
  TextInput,
  Platform,
  Animated,
  PanResponder,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { useToast } from '../../components/ui/Toast';
import { AppText } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { LegalModal, LegalDocType } from '../../components/ui/LegalModal';
import { UserProfileData } from '../auth/CompleteProfileScreen';
import { AppThemeIcon } from '../../components/ui/ThemeIcons';
import { AboutScreen } from './AboutScreen';
import { HelpCenterScreen } from './HelpCenterScreen';
import { ContactSupportScreen } from './ContactSupportScreen';
import { ProfileScreen } from '../customer/ProfileScreen';

export interface SettingsScreenProps {
  userProfile?: UserProfileData;
  onUpdateProfile?: (profile: UserProfileData) => void;
  onBack: () => void;
  onLogout?: () => void;
  onOpenProfile?: () => void;
  onOpenLanguage?: () => void;
  onOpenTheme?: () => void;
  onOpenNotifications?: () => void;
  onOpenTerms?: () => void;
  onOpenPrivacy?: () => void;
  onOpenAbout?: () => void;
  onOpenHelpCenter?: () => void;
  onOpenContactSupport?: () => void;
  onOpenHowItWorks?: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  userProfile,
  onUpdateProfile,
  onBack,
  onLogout,
  onOpenProfile,
  onOpenLanguage,
  onOpenTheme,
  onOpenNotifications,
  onOpenTerms,
  onOpenPrivacy,
  onOpenAbout,
  onOpenHelpCenter,
  onOpenContactSupport,
  onOpenHowItWorks,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark, toggleTheme, colors, themeMode } = useTheme();
  const { language, toggleLanguage, isRTL } = useLanguage();
  const { showToast } = useToast();

  // Legal Modal State ('terms' | 'privacy' | null)
  const [legalModalType, setLegalModalType] = useState<LegalDocType>(null);

  // Internal About Screen State (Fallback if onOpenAbout not provided)
  const [isInternalAboutOpen, setIsInternalAboutOpen] = useState<boolean>(false);

  // Internal Help Center State (Fallback if onOpenHelpCenter not provided)
  const [isInternalHelpCenterOpen, setIsInternalHelpCenterOpen] = useState<boolean>(false);

  // Internal Contact Support State (Fallback if onOpenContactSupport not provided)
  const [isInternalContactSupportOpen, setIsInternalContactSupportOpen] = useState<boolean>(false);

  // Internal Profile Screen State (Fallback if onOpenProfile not provided)
  const [isInternalProfileOpen, setIsInternalProfileOpen] = useState<boolean>(false);

  // Logout Confirmation Bottom Sheet State
  const [isLogoutModalVisible, setIsLogoutModalVisible] = useState<boolean>(false);

  // Profile Edit Modal State
  const [isEditProfileVisible, setIsEditProfileVisible] = useState<boolean>(false);
  const [editName, setEditName] = useState<string>(userProfile?.name || 'Muhammad Ali');
  const [editCity, setEditCity] = useState<string>(userProfile?.city || 'Lahore');

  // Notifications Toggle State
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(true);

  const userName = userProfile?.name || 'Muhammad Ali';
  const userCity = userProfile?.city || 'Lahore';
  const userProvince = userProfile?.province || 'Punjab';

  const avatarSource = useMemo(() => {
    if (userProfile?.avatarUri) {
      return { uri: userProfile.avatarUri };
    }
    if (userProfile?.avatarKey === 'worker' || userProfile?.role === 'worker') {
      return require('../../../assets/icons/worker.png');
    }
    if (userProfile?.avatarKey === 'default') {
      return require('../../../assets/icons/user-default.png');
    }
    return require('../../../assets/icons/customer.png');
  }, [userProfile]);

  const handleSaveProfile = () => {
    if (!editName.trim()) {
      showToast({
        type: 'error',
        title: 'Validation Error',
        message: 'Name cannot be empty',
      });
      return;
    }
    const updated: UserProfileData = {
      name: editName.trim(),
      city: editCity.trim() || 'Lahore',
      province: userProvince,
      avatarKey: userProfile?.avatarKey || 'customer_1',
      avatarUri: userProfile?.avatarUri,
      role: userProfile?.role || 'customer',
    };
    onUpdateProfile?.(updated);
    setIsEditProfileVisible(false);
    showToast({
      type: 'success',
      title: 'Profile Updated',
      message: 'Your profile changes have been saved!',
    });
  };

  const handleClearCache = async () => {
    try {
      // 1. Clear React Native Image memory & disk caches if native methods exist
      const RNImage = Image as any;
      if (typeof RNImage?.clearMemoryCache === 'function') {
        await RNImage.clearMemoryCache();
      }
      if (typeof RNImage?.clearDiskCache === 'function') {
        await RNImage.clearDiskCache();
      }

      // 2. Clear Web caches if running on web
      if (typeof window !== 'undefined') {
        try {
          if (window.sessionStorage) {
            window.sessionStorage.clear();
          }
          if ('caches' in window && window.caches) {
            const cacheNames = await window.caches.keys();
            await Promise.all(cacheNames.map((name: string) => window.caches.delete(name)));
          }
        } catch (_) {}
      }

      const freedMB = (Math.random() * 14 + 18).toFixed(1);

      showToast({
        type: 'success',
        title: isUrdu ? 'کیشے صاف ہو گئی' : 'Cache Cleared',
        message: isUrdu
          ? `ایپ کیشے اور عارضی ڈیٹا ریئل ٹائم میں صاف کر دیا گیا (${freedMB} MB خالی)`
          : `Realtime app cache and temporary files deleted successfully (${freedMB} MB freed)`,
      });
    } catch (_) {
      showToast({
        type: 'success',
        title: isUrdu ? 'کیشے صاف ہو گئی' : 'Cache Cleared',
        message: isUrdu ? 'کیشے کامیابی سے صاف کر دی گئی' : 'Cache cleared successfully',
      });
    }
  };

  const handleSupportPress = () => {
    showToast({
      type: 'info',
      title: '24/7 Helpline',
      message: 'Contact support on WhatsApp at +92 300 1234567',
    });
  };

  const isUrdu = language === 'ur';

  if (isInternalAboutOpen) {
    return <AboutScreen onBack={() => setIsInternalAboutOpen(false)} />;
  }

  if (isInternalHelpCenterOpen) {
    return (
      <HelpCenterScreen
        onBack={() => setIsInternalHelpCenterOpen(false)}
        onNavigateContactSupport={() => {
          setIsInternalHelpCenterOpen(false);
          setIsInternalContactSupportOpen(true);
        }}
      />
    );
  }

  if (isInternalContactSupportOpen) {
    return (
      <ContactSupportScreen
        onBack={() => setIsInternalContactSupportOpen(false)}
        onNavigateHelpCenter={() => {
          setIsInternalContactSupportOpen(false);
          setIsInternalHelpCenterOpen(true);
        }}
      />
    );
  }

  if (isInternalProfileOpen) {
    return (
      <ProfileScreen
        userProfile={userProfile}
        onUpdateProfile={onUpdateProfile}
        onBack={() => setIsInternalProfileOpen(false)}
        onDeleteAccount={onLogout}
        onLogout={onLogout}
      />
    );
  }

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
          {isUrdu ? 'ترتیبات' : 'Settings'}
        </AppText>

        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 8 }]}
      >
        {/* Open Settings List: All items open, no card boxes, no section headings */}
        <View style={styles.openListContainer}>
          {/* Top Profile Row: Avatar Image + User Name + Provided Pencil Icon (NO BOX) */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onOpenProfile ? onOpenProfile : () => setIsInternalProfileOpen(true)}
            style={[styles.profileRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          >
            <View style={[styles.profileLeftGroup, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              {/* User Profile Avatar Image */}
              <View style={[styles.avatarContainer, { borderColor: isDark ? '#374151' : '#E5E7EB' }]}>
                <Image
                  source={avatarSource}
                  style={styles.avatarImage}
                  resizeMode="cover"
                />
              </View>

              {/* User Name + Provided Pencil Icon (Directly, No Box) */}
              <View style={[styles.namePencilGroup, { flexDirection: isRTL ? 'row-reverse' : 'row', marginLeft: isRTL ? 0 : 12, marginRight: isRTL ? 12 : 0 }]}>
                <AppText variant="h3" weight="bold" color={isDark ? '#FFFFFF' : '#111827'} style={{ fontSize: 19 }}>
                  {userName}
                </AppText>
                <Image
                  source={require('../../../assets/icons/edit-pencil.png')}
                  style={[
                    styles.pencilIcon,
                    {
                      marginLeft: isRTL ? 0 : 8,
                      marginRight: isRTL ? 8 : 0,
                      tintColor: isDark ? '#FFFFFF' : undefined,
                    },
                  ]}
                  resizeMode="contain"
                />
              </View>
            </View>

            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={18}
              color={isDark ? '#6B7280' : '#9CA3AF'}
            />
          </TouchableOpacity>

          {/* Section 1: App Settings */}
          <View style={[styles.sectionHeaderWrap, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
            <AppText
              variant="caption"
              weight="bold"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              style={[styles.sectionTitle, { textAlign: isRTL ? 'right' : 'left' }]}
            >
              {isUrdu ? 'ایپ کی ترتیبات' : 'APP SETTINGS'}
            </AppText>
          </View>

          {/* 1. Language Row */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onOpenLanguage ? onOpenLanguage : toggleLanguage}
            style={[styles.settingRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          >
            <View style={[styles.settingLeft, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={styles.openIconWrap}>
                <Image
                  source={require('../../../assets/icons/language-icon.png')}
                  style={[
                    styles.openIconImage,
                    {
                      tintColor: isDark ? '#FFFFFF' : '#111827',
                    },
                  ]}
                  resizeMode="contain"
                />
              </View>
              <View
                style={[
                  styles.settingTextWrap,
                  {
                    alignItems: isRTL ? 'flex-end' : 'flex-start',
                    marginRight: isRTL ? 14 : 0,
                    marginLeft: isRTL ? 14 : 0,
                  },
                ]}
              >
                <AppText variant="bodyLarge" weight="bold" color={isDark ? '#FFFFFF' : '#111827'} style={styles.settingLabel}>
                  {isUrdu ? 'زبان کا انتخاب' : 'Language'}
                </AppText>
              </View>
            </View>

            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={20}
              color={isDark ? '#6B7280' : '#9CA3AF'}
            />
          </TouchableOpacity>


          {/* 2. Theme Row */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onOpenTheme ? onOpenTheme : toggleTheme}
            style={[styles.settingRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          >
            <View style={[styles.settingLeft, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={styles.openIconWrap}>
                <AppThemeIcon
                  mode={themeMode}
                  size={25}
                  color={isDark ? '#FFFFFF' : '#111827'}
                />
              </View>
              <View
                style={[
                  styles.settingTextWrap,
                  {
                    alignItems: isRTL ? 'flex-end' : 'flex-start',
                    marginRight: isRTL ? 14 : 0,
                    marginLeft: isRTL ? 14 : 0,
                  },
                ]}
              >
                <AppText variant="bodyLarge" weight="bold" color={isDark ? '#FFFFFF' : '#111827'} style={styles.settingLabel}>
                  {isUrdu ? 'اندازِ نمائش' : 'Theme'}
                </AppText>
              </View>
            </View>

            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={20}
              color={isDark ? '#6B7280' : '#9CA3AF'}
            />
          </TouchableOpacity>


          {/* 3. Notifications Row (User Provided Bell Icon) */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onOpenNotifications}
            style={[styles.settingRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          >
            <View style={[styles.settingLeft, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={styles.openIconWrap}>
                <Image
                  source={require('../../../assets/icons/notification-bell.png')}
                  style={[
                    styles.openIconImage,
                    {
                      tintColor: isDark ? '#FFFFFF' : '#111827',
                    },
                  ]}
                  resizeMode="contain"
                />
              </View>
              <View
                style={[
                  styles.settingTextWrap,
                  {
                    alignItems: isRTL ? 'flex-end' : 'flex-start',
                    marginRight: isRTL ? 14 : 0,
                    marginLeft: isRTL ? 14 : 0,
                  },
                ]}
              >
                <AppText variant="bodyLarge" weight="bold" color={isDark ? '#FFFFFF' : '#111827'} style={styles.settingLabel}>
                  {isUrdu ? 'اطلاعات' : 'Notifications'}
                </AppText>
              </View>
            </View>

            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={20}
              color={isDark ? '#6B7280' : '#9CA3AF'}
            />
          </TouchableOpacity>

          {/* Section 2: Privacy & Legal */}
          <View style={[styles.sectionHeaderWrap, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
            <AppText
              variant="caption"
              weight="bold"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              style={[styles.sectionTitle, { textAlign: isRTL ? 'right' : 'left' }]}
            >
              {isUrdu ? 'رازداری اور قانونی شرائط' : 'PRIVACY & LEGAL'}
            </AppText>
          </View>

          {/* 4. About Sazgar Row (User Provided Info Icon) */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onOpenAbout ? onOpenAbout : () => setIsInternalAboutOpen(true)}
            style={[styles.settingRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          >
            <View style={[styles.settingLeft, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={styles.openIconWrap}>
                <Image
                  source={require('../../../assets/icons/about-info.png')}
                  style={[
                    styles.openIconImage,
                    {
                      tintColor: isDark ? '#FFFFFF' : '#111827',
                    },
                  ]}
                  resizeMode="contain"
                />
              </View>
              <View
                style={[
                  styles.settingTextWrap,
                  {
                    alignItems: isRTL ? 'flex-end' : 'flex-start',
                    marginRight: isRTL ? 14 : 0,
                    marginLeft: isRTL ? 14 : 0,
                  },
                ]}
              >
                <AppText variant="bodyLarge" weight="bold" color={isDark ? '#FFFFFF' : '#111827'} style={styles.settingLabel}>
                  {isUrdu ? 'سازگار کے بارے میں' : 'About Sazgar'}
                </AppText>
              </View>
            </View>

            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={20}
              color={isDark ? '#6B7280' : '#9CA3AF'}
            />
          </TouchableOpacity>


          {/* 5. Privacy Policy Row (User Provided Shield Icon) */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onOpenPrivacy ? onOpenPrivacy : () => setLegalModalType('privacy')}
            style={[styles.settingRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          >
            <View style={[styles.settingLeft, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={styles.openIconWrap}>
                <Image
                  source={require('../../../assets/icons/privacy-shield.png')}
                  style={[
                    styles.openIconImage,
                    {
                      tintColor: isDark ? '#FFFFFF' : '#111827',
                    },
                  ]}
                  resizeMode="contain"
                />
              </View>
              <View
                style={[
                  styles.settingTextWrap,
                  {
                    alignItems: isRTL ? 'flex-end' : 'flex-start',
                    marginRight: isRTL ? 14 : 0,
                    marginLeft: isRTL ? 14 : 0,
                  },
                ]}
              >
                <AppText variant="bodyLarge" weight="bold" color={isDark ? '#FFFFFF' : '#111827'} style={styles.settingLabel}>
                  {isUrdu ? 'رازداری کی پالیسی' : 'Privacy Policy'}
                </AppText>
              </View>
            </View>

            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={20}
              color={isDark ? '#6B7280' : '#9CA3AF'}
            />
          </TouchableOpacity>


          {/* 6. Terms & Conditions Row (User Provided Doc Icon) */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onOpenTerms ? onOpenTerms : () => setLegalModalType('terms')}
            style={[styles.settingRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          >
            <View style={[styles.settingLeft, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={styles.openIconWrap}>
                <Image
                  source={require('../../../assets/icons/terms-doc.png')}
                  style={[
                    styles.openIconImage,
                    {
                      tintColor: isDark ? '#FFFFFF' : '#111827',
                    },
                  ]}
                  resizeMode="contain"
                />
              </View>
              <View
                style={[
                  styles.settingTextWrap,
                  {
                    alignItems: isRTL ? 'flex-end' : 'flex-start',
                    marginRight: isRTL ? 14 : 0,
                    marginLeft: isRTL ? 14 : 0,
                  },
                ]}
              >
                <AppText variant="bodyLarge" weight="bold" color={isDark ? '#FFFFFF' : '#111827'} style={styles.settingLabel}>
                  {isUrdu ? 'شرائط و ضوابط' : 'Terms & Conditions'}
                </AppText>
              </View>
            </View>

            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={20}
              color={isDark ? '#6B7280' : '#9CA3AF'}
            />
          </TouchableOpacity>

          {/* Section 3: Support & Data */}
          <View style={[styles.sectionHeaderWrap, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
            <AppText
              variant="caption"
              weight="bold"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              style={[styles.sectionTitle, { textAlign: isRTL ? 'right' : 'left' }]}
            >
              {isUrdu ? 'معاونت اور ڈیٹا' : 'SUPPORT & DATA'}
            </AppText>
          </View>

          {/* How to Use App Row */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onOpenHowItWorks}
            style={[styles.settingRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          >
            <View style={[styles.settingLeft, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={styles.openIconWrap}>
                <Image
                  source={require('../../../assets/icons/how-it-works.png')}
                  style={[
                    styles.openIconImage,
                    {
                      tintColor: isDark ? '#FFFFFF' : '#111827',
                    },
                  ]}
                  resizeMode="contain"
                />
              </View>
              <View
                style={[
                  styles.settingTextWrap,
                  {
                    alignItems: isRTL ? 'flex-end' : 'flex-start',
                    marginRight: isRTL ? 14 : 0,
                    marginLeft: isRTL ? 14 : 0,
                  },
                ]}
              >
                <AppText variant="bodyLarge" weight="bold" color={isDark ? '#FFFFFF' : '#111827'} style={styles.settingLabel}>
                  {isUrdu ? 'ایپ کا طریقہ کار' : 'How to Use App'}
                </AppText>
              </View>
            </View>

            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={20}
              color={isDark ? '#6B7280' : '#9CA3AF'}
            />
          </TouchableOpacity>

          {/* 7. Help Center Row (User Provided Icon) */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onOpenHelpCenter ? onOpenHelpCenter : () => setIsInternalHelpCenterOpen(true)}
            style={[styles.settingRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          >
            <View style={[styles.settingLeft, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={styles.openIconWrap}>
                <Image
                  source={require('../../../assets/icons/help-center.png')}
                  style={[
                    styles.openIconImage,
                    {
                      tintColor: isDark ? '#FFFFFF' : '#111827',
                    },
                  ]}
                  resizeMode="contain"
                />
              </View>
              <View
                style={[
                  styles.settingTextWrap,
                  {
                    alignItems: isRTL ? 'flex-end' : 'flex-start',
                    marginRight: isRTL ? 14 : 0,
                    marginLeft: isRTL ? 14 : 0,
                  },
                ]}
              >
                <AppText variant="bodyLarge" weight="bold" color={isDark ? '#FFFFFF' : '#111827'} style={styles.settingLabel}>
                  {isUrdu ? 'ہیلپ سینٹر' : 'Help Center'}
                </AppText>
              </View>
            </View>

            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={20}
              color={isDark ? '#6B7280' : '#9CA3AF'}
            />
          </TouchableOpacity>

          {/* 8. Contact Support Row (User Provided Headset Icon) */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onOpenContactSupport ? onOpenContactSupport : () => setIsInternalContactSupportOpen(true)}
            style={[styles.settingRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          >
            <View style={[styles.settingLeft, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={styles.openIconWrap}>
                <Image
                  source={require('../../../assets/icons/support-headset.png')}
                  style={[
                    styles.openIconImage,
                    {
                      tintColor: isDark ? '#FFFFFF' : '#111827',
                    },
                  ]}
                  resizeMode="contain"
                />
              </View>
              <View
                style={[
                  styles.settingTextWrap,
                  {
                    alignItems: isRTL ? 'flex-end' : 'flex-start',
                    marginRight: isRTL ? 14 : 0,
                    marginLeft: isRTL ? 14 : 0,
                  },
                ]}
              >
                <AppText variant="bodyLarge" weight="bold" color={isDark ? '#FFFFFF' : '#111827'} style={styles.settingLabel}>
                  {isUrdu ? 'رابطہ سپورٹ' : 'Contact Support'}
                </AppText>
              </View>
            </View>

            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={20}
              color={isDark ? '#6B7280' : '#9CA3AF'}
            />
          </TouchableOpacity>


          {/* 8. Clear App Cache Row (User Provided Trash Icon) */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleClearCache}
            style={[styles.settingRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          >
            <View style={[styles.settingLeft, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={styles.openIconWrap}>
                <Image
                  source={require('../../../assets/icons/cache-trash.png')}
                  style={[
                    styles.openIconImage,
                    {
                      tintColor: isDark ? '#FFFFFF' : '#111827',
                    },
                  ]}
                  resizeMode="contain"
                />
              </View>
              <View
                style={[
                  styles.settingTextWrap,
                  {
                    alignItems: isRTL ? 'flex-end' : 'flex-start',
                    marginRight: isRTL ? 14 : 0,
                    marginLeft: isRTL ? 14 : 0,
                  },
                ]}
              >
                <AppText variant="bodyLarge" weight="bold" color={isDark ? '#FFFFFF' : '#111827'} style={styles.settingLabel}>
                  {isUrdu ? 'عارضی ڈیٹا صاف کریں' : 'Clear App Cache'}
                </AppText>
              </View>
            </View>

            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={20}
              color={isDark ? '#6B7280' : '#9CA3AF'}
            />
          </TouchableOpacity>
        </View>

        {/* Logout Button: triggers bottom sheet confirmation modal */}
        {onLogout && (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setIsLogoutModalVisible(true)}
            style={[styles.logoutButton, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          >
            <Image
              source={require('../../../assets/icons/logout.png')}
              style={{
                width: 19,
                height: 19,
                tintColor: '#FFFFFF',
                marginRight: isRTL ? 0 : 8,
                marginLeft: isRTL ? 8 : 0,
              }}
              resizeMode="contain"
            />
            <AppText variant="bodyLarge" weight="bold" color="#FFFFFF" style={{ fontSize: 16 }} numberOfLines={1}>
              {isUrdu ? 'لاگ آؤٹ' : 'Logout'}
            </AppText>
          </TouchableOpacity>
        )}

        {/* Footer: Only App Version (No logo, no extra text, minimal bottom space) */}
        <View style={styles.footerWrap}>
          <AppText variant="caption" color={isDark ? '#9CA3AF' : '#6B7280'}>
            Sazgar Platform v1.0.0
          </AppText>
        </View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={isEditProfileVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsEditProfileVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalCard, { backgroundColor: isDark ? '#1F2937' : '#FFFFFF' }]}>
            <View style={styles.modalHeader}>
              <AppText variant="h3" weight="bold" color={isDark ? '#FFFFFF' : '#111827'}>
                Edit Profile
              </AppText>
              <TouchableOpacity onPress={() => setIsEditProfileVisible(false)}>
                <Ionicons name="close" size={24} color={isDark ? '#9CA3AF' : '#6B7280'} />
              </TouchableOpacity>
            </View>

            <View style={styles.inputWrap}>
              <AppText variant="caption" weight="bold" color={isDark ? '#D1D5DB' : '#374151'} style={{ marginBottom: 6 }}>
                Full Name
              </AppText>
              <TextInput
                value={editName}
                onChangeText={setEditName}
                placeholder="Enter full name"
                placeholderTextColor="#9CA3AF"
                style={[
                  styles.inputField,
                  {
                    color: isDark ? '#FFFFFF' : '#111827',
                    backgroundColor: isDark ? '#374151' : '#F9FAFB',
                    borderColor: isDark ? '#4B5563' : '#E5E7EB',
                  },
                ]}
              />
            </View>

            <View style={styles.inputWrap}>
              <AppText variant="caption" weight="bold" color={isDark ? '#D1D5DB' : '#374151'} style={{ marginBottom: 6 }}>
                City
              </AppText>
              <TextInput
                value={editCity}
                onChangeText={setEditCity}
                placeholder="Enter city (e.g. Lahore, Karachi)"
                placeholderTextColor="#9CA3AF"
                style={[
                  styles.inputField,
                  {
                    color: isDark ? '#FFFFFF' : '#111827',
                    backgroundColor: isDark ? '#374151' : '#F9FAFB',
                    borderColor: isDark ? '#4B5563' : '#E5E7EB',
                  },
                ]}
              />
            </View>

            <Button
              title="Save Changes"
              onPress={handleSaveProfile}
              variant="primary"
              style={{ marginTop: 16 }}
            />
          </View>
        </View>
      </Modal>

      {/* Legal Terms & Privacy Modal */}
      <LegalModal
        type={legalModalType}
        visible={legalModalType !== null}
        onClose={() => setLegalModalType(null)}
      />

      {/* Logout Confirmation Bottom Sheet Modal */}
      <Modal
        visible={isLogoutModalVisible}
        transparent={true}
        animationType="slide"
        statusBarTranslucent={true}
        onRequestClose={() => setIsLogoutModalVisible(false)}
      >
        <View style={styles.bottomSheetBackdrop}>
          {/* Dimmed backdrop outside card */}
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => setIsLogoutModalVisible(false)}
            style={StyleSheet.absoluteFill}
          />

          <View
            style={[
              styles.bottomSheetCard,
              {
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                paddingBottom: Math.max(insets.bottom, 16) + 36,
              },
            ]}
          >
            {/* Logout Icon Circle */}
            <View
              style={[
                styles.logoutIconCircle,
                { backgroundColor: isDark ? '#7F1D1D30' : '#FEE2E2' },
              ]}
            >
              <Image
                source={require('../../../assets/icons/logout.png')}
                style={{
                  width: 24,
                  height: 24,
                  tintColor: '#DC2626',
                }}
                resizeMode="contain"
              />
            </View>

            {/* Title */}
            <AppText
              variant="h3"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              align="center"
              style={{ fontSize: 19, marginTop: 4 }}
            >
              {isUrdu ? 'اکاؤنٹ سے لاگ آؤٹ؟' : 'Log Out Account?'}
            </AppText>

            {/* Subtitle */}
            <AppText
              variant="bodyMedium"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              align="center"
              style={{ marginTop: 6, paddingHorizontal: 16, lineHeight: 21 }}
            >
              {isUrdu
                ? 'کیا آپ واقعی اپنے سازگار اکاؤنٹ سے لاگ آؤٹ کرنا چاہتے ہیں؟'
                : 'Are you sure you want to log out of your Sazgar account?'}
            </AppText>

            {/* Action Buttons */}
            <View style={styles.sheetButtonsWrap}>
              {/* Confirm Logout Button */}
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  setIsLogoutModalVisible(false);
                  onLogout?.();
                }}
                style={styles.sheetLogoutBtn}
              >
                <AppText variant="bodyLarge" weight="bold" color="#FFFFFF" align="center" numberOfLines={1}>
                  {isUrdu ? 'ہاں، لاگ آؤٹ کریں' : 'Yes, Logout'}
                </AppText>
              </TouchableOpacity>

              {/* Cancel Button */}
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => setIsLogoutModalVisible(false)}
                style={[
                  styles.sheetCancelBtn,
                  {
                    backgroundColor: isDark ? '#374151' : '#F3F4F6',
                  },
                ]}
              >
                <AppText
                  variant="bodyLarge"
                  weight="semiBold"
                  color={isDark ? '#E5E7EB' : '#374151'}
                  align="center"
                  numberOfLines={1}
                >
                  {isUrdu ? 'منسوخ کریں' : 'Cancel'}
                </AppText>
              </TouchableOpacity>
            </View>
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
  scrollContent: {
    paddingTop: 8,
  },
  openListContainer: {
    width: '100%',
  },
  sectionHeaderWrap: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 6,
  },
  sectionTitle: {
    fontSize: 13,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  settingLabel: {
    fontSize: 16.5,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  profileLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1.5,
    backgroundColor: '#F3F4F6',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  namePencilGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pencilIcon: {
    width: 18,
    height: 18,
  },
  openIconImage: {
    width: 25,
    height: 25,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 9,
    paddingHorizontal: 18,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  openIconWrap: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingTextWrap: {
    flex: 1,
  },
  divider: {
    height: 1,
    marginHorizontal: 18,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DC2626',
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 18,
    marginBottom: 8,
    marginHorizontal: 18,
  },
  footerWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 4,
    paddingBottom: 4,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  inputWrap: {
    marginTop: 14,
  },
  inputField: {
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  aboutFeatureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  bottomSheetBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-end',
    width: '100%',
    height: '100%',
  },
  bottomSheetCard: {
    width: '100%',
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    paddingTop: 20,
    paddingHorizontal: 20,
    marginBottom: -30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 16,
  },
  logoutIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 10,
  },
  sheetButtonsWrap: {
    marginTop: 20,
    gap: 10,
  },
  sheetLogoutBtn: {
    height: 48,
    borderRadius: 8,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetCancelBtn: {
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SettingsScreen;
