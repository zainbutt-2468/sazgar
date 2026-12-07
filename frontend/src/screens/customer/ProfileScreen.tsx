import React, { useState, useMemo } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Modal,
  TextInput,
  useWindowDimensions,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../components/ui/Toast';
import { UserProfileData } from '../auth/CompleteProfileScreen';
import { getLocationNameUrdu } from '../../data/locations';
import { DeleteAccountScreen } from './DeleteAccountScreen';
import { ChangePhoneScreen } from './ChangePhoneScreen';

export interface ProfileScreenProps {
  userProfile?: UserProfileData;
  phoneNumber?: string;
  onUpdateProfile?: (updated: UserProfileData) => void;
  onBack?: () => void;
  onDeleteAccount?: () => void;
  onNavigateEditProfile?: () => void;
  onNavigateChangePhone?: () => void;
  onNavigateDeleteAccount?: () => void;
  onLogout?: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  userProfile,
  phoneNumber = '+92 300 1234567',
  onUpdateProfile,
  onBack,
  onDeleteAccount,
  onNavigateEditProfile,
  onNavigateChangePhone,
  onNavigateDeleteAccount,
  onLogout,
}) => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const { showToast } = useToast();

  const isUrdu = language === 'ur';

  // Dedicated Screen States
  const [isDeleteScreenOpen, setIsDeleteScreenOpen] = useState(false);
  const [isChangePhoneOpen, setIsChangePhoneOpen] = useState(false);
  const [isLogoutModalVisible, setIsLogoutModalVisible] = useState(false);

  // Edit Profile Modal State
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editName, setEditName] = useState(userProfile?.name || 'Muhammad Ali');
  const [editCity, setEditCity] = useState(userProfile?.city || 'Lahore');

  // Phone Number State
  const [currentPhone, setCurrentPhone] = useState(phoneNumber || '+92 300 1234567');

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

  const avatarSource = useMemo(() => {
    if (userProfile?.avatarUri) {
      return { uri: userProfile.avatarUri };
    }
    if (userProfile?.avatarKey === 'worker' || userProfile?.role === 'worker') {
      return require('../../../assets/icons/worker.png');
    }
    if (userProfile?.avatarKey === 'customer') {
      return require('../../../assets/icons/customer.png');
    }
    return require('../../../assets/icons/customer.png');
  }, [userProfile]);

  const handleSaveProfile = () => {
    if (!editName.trim()) {
      showToast({
        type: 'error',
        title: isUrdu ? 'غلطی' : 'Validation Error',
        message: isUrdu ? 'نام خالی نہیں ہو سکتا' : 'Name cannot be empty',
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
    setIsEditModalVisible(false);
    showToast({
      type: 'success',
      title: isUrdu ? 'کامیابی!' : 'Profile Updated',
      message: isUrdu ? 'آپ کی معلومات کامیابی سے محفوظ ہو گئی ہیں۔' : 'Your profile details have been saved.',
    });
  };

  const isTablet = width > 550;
  const horizontalPadding = isTablet ? 28 : 18;

  if (isDeleteScreenOpen) {
    return (
      <DeleteAccountScreen
        onBack={() => setIsDeleteScreenOpen(false)}
        onSuccessDelete={() => {
          setIsDeleteScreenOpen(false);
          onDeleteAccount?.();
        }}
      />
    );
  }

  if (isChangePhoneOpen) {
    return (
      <ChangePhoneScreen
        currentPhoneNumber={currentPhone}
        onBack={() => setIsChangePhoneOpen(false)}
        onSuccess={(newNum) => {
          setCurrentPhone(newNum);
          setIsChangePhoneOpen(false);
        }}
      />
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#111827' : '#F9FAFB' }]}>
      {/* Top App Bar with Single-Line Centered Title (NO Settings Button) */}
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
        {onBack ? (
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
        ) : (
          <View style={{ width: 38 }} />
        )}

        <AppText
          variant="h3"
          weight="bold"
          color={isDark ? '#FFFFFF' : '#111827'}
          numberOfLines={1}
          align="center"
          style={styles.headerTitle}
        >
          {isUrdu ? 'پروفائل سیٹنگز' : 'Profile Settings'}
        </AppText>

        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingHorizontal: horizontalPadding }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Compact Red Card with user info: Avatar, Name on top, Location below, Rating below */}
        <View style={styles.greetingRedBoxWrapper}>
          <TouchableOpacity
            activeOpacity={onNavigateEditProfile ? 0.88 : 1}
            onPress={onNavigateEditProfile}
            style={[styles.greetingRedBox, { flexDirection: 'row' }]}
          >
            <View style={styles.redBoxDecorCircle} />

            {/* Avatar Column */}
            <View style={[styles.avatarCol, { marginRight: 14, marginLeft: 0 }]}>
              <View style={styles.avatarWrap}>
                <Image source={avatarSource} style={styles.avatarImg} />
                <View style={styles.onlineBadge} />
              </View>
            </View>

            {/* Header Text Wrap: 1. Name, 2. Location, 3. Rating */}
            <View style={[styles.headerTextWrap, { alignItems: 'flex-start' }]}>
              {/* 1. Name on Top */}
              <AppText
                variant="h2"
                weight="bold"
                color="#FFFFFF"
                numberOfLines={1}
                align="left"
                style={[styles.userNameText, { textAlign: 'left' }]}
              >
                {userName}
              </AppText>

              {/* 2. Location below Name */}
              <View style={[styles.locationRow, { flexDirection: 'row', alignItems: 'center' }]}>
                <Image
                  source={require('../../../assets/icons/city-pin.png')}
                  style={{ width: 13, height: 13, tintColor: '#FFFFFF', resizeMode: 'contain' }}
                />
                <AppText
                  variant="caption"
                  weight="medium"
                  color="#FFFFFF"
                  align="left"
                  style={[styles.locationText, { marginLeft: 4, textAlign: 'left' }]}
                >
                  {displayLocation}
                </AppText>
              </View>

              {/* 3. Rating below Location */}
              <View style={[styles.ratingRowUnderLocation, { flexDirection: 'row', alignItems: 'center' }]}>
                <Ionicons name="star" size={12} color="#FBBF24" />
                <AppText variant="caption" weight="bold" color="#FFFFFF" align="left" style={[styles.ratingScore, { textAlign: 'left' }]}>
                  4.9
                </AppText>
                <AppText variant="caption" weight="medium" color="rgba(255, 255, 255, 0.9)" align="left" style={[styles.jobsCount, { textAlign: 'left' }]}>
                  (32)
                </AppText>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Section: Profile Options (Clean text-only rows, 3 items) */}
        <View style={styles.optionsList}>
          {/* 1. Edit Profile Option */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => {
              if (onNavigateEditProfile) {
                onNavigateEditProfile();
              }
            }}
            style={[styles.optionRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          >
            <View
              style={[
                styles.optionTextWrap,
                {
                  alignItems: isRTL ? 'flex-end' : 'flex-start',
                },
              ]}
            >
              <AppText variant="bodyLarge" weight="bold" color={isDark ? '#FFFFFF' : '#111827'} style={{ fontSize: 16 }}>
                {isUrdu ? 'پروفائل میں ترمیم کریں' : 'Edit Profile'}
              </AppText>
              <AppText variant="bodyMedium" color={isDark ? '#9CA3AF' : '#6B7280'} numberOfLines={1}>
                {isUrdu ? 'نام اور شہر تبدیل کریں' : 'Update your name and city'}
              </AppText>
            </View>
            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={20}
              color={isDark ? '#6B7280' : '#9CA3AF'}
            />
          </TouchableOpacity>

          {/* 2. Change Phone Number Option */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onNavigateChangePhone ? onNavigateChangePhone : () => setIsChangePhoneOpen(true)}
            style={[styles.optionRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          >
            <View
              style={[
                styles.optionTextWrap,
                {
                  alignItems: isRTL ? 'flex-end' : 'flex-start',
                },
              ]}
            >
              <AppText variant="bodyLarge" weight="bold" color={isDark ? '#FFFFFF' : '#111827'} style={{ fontSize: 16 }}>
                {isUrdu ? 'فون نمبر تبدیل کریں' : 'Change Phone Number'}
              </AppText>
              <AppText variant="bodyMedium" color={isDark ? '#9CA3AF' : '#6B7280'} numberOfLines={1}>
                {currentPhone}
              </AppText>
            </View>
            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={20}
              color={isDark ? '#6B7280' : '#9CA3AF'}
            />
          </TouchableOpacity>

          {/* Section: Danger Zone Heading */}
          <View style={[styles.sectionHeaderWrap, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
            <AppText
              variant="caption"
              weight="bold"
              color="#DC2626"
              style={[styles.sectionTitle, { textAlign: isRTL ? 'right' : 'left' }]}
            >
              {isUrdu ? 'خطرناک زون' : 'DANGER ZONE'}
            </AppText>
          </View>

          {/* 3. Delete Account Option */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onNavigateDeleteAccount ? onNavigateDeleteAccount : () => setIsDeleteScreenOpen(true)}
            style={[styles.optionRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
          >
            <View
              style={[
                styles.optionTextWrap,
                {
                  alignItems: isRTL ? 'flex-end' : 'flex-start',
                },
              ]}
            >
              <AppText variant="bodyLarge" weight="bold" color="#DC2626" style={{ fontSize: 16 }}>
                {isUrdu ? 'اکاؤنٹ حذف کریں' : 'Delete Account'}
              </AppText>
              <AppText variant="bodyMedium" color={isDark ? '#9CA3AF' : '#6B7280'} numberOfLines={1}>
                {isUrdu ? 'اپنا اکاؤنٹ مستقل طور پر ختم کریں' : 'Permanently remove your account'}
              </AppText>
            </View>
            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={20}
              color="#DC2626"
            />
          </TouchableOpacity>
        </View>

        {/* Full Red Logout Button */}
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
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={isEditModalVisible}
        transparent={true}
        animationType="slide"
        statusBarTranslucent={true}
        onRequestClose={() => setIsEditModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalCard, { backgroundColor: isDark ? '#1F2937' : '#FFFFFF' }]}>
            <View style={styles.modalHeader}>
              <AppText variant="h3" weight="bold" color={isDark ? '#FFFFFF' : '#111827'}>
                {isUrdu ? 'پروفائل میں ترمیم' : 'Edit Profile'}
              </AppText>
              <TouchableOpacity onPress={() => setIsEditModalVisible(false)}>
                <Ionicons name="close" size={24} color={isDark ? '#9CA3AF' : '#6B7280'} />
              </TouchableOpacity>
            </View>

            <View style={styles.inputWrap}>
              <AppText variant="caption" weight="bold" color={isDark ? '#D1D5DB' : '#374151'} style={{ marginBottom: 6 }}>
                {isUrdu ? 'پورا نام' : 'Full Name'}
              </AppText>
              <TextInput
                value={editName}
                onChangeText={setEditName}
                placeholder={isUrdu ? 'اپنا نام درج کریں' : 'Enter your name'}
                placeholderTextColor={isDark ? '#6B7280' : '#9CA3AF'}
                style={[
                  styles.inputField,
                  {
                    color: isDark ? '#FFFFFF' : '#111827',
                    backgroundColor: isDark ? '#374151' : '#F9FAFB',
                    borderColor: isDark ? '#4B5563' : '#E5E7EB',
                    textAlign: isRTL ? 'right' : 'left',
                  },
                ]}
              />
            </View>

            <View style={styles.inputWrap}>
              <AppText variant="caption" weight="bold" color={isDark ? '#D1D5DB' : '#374151'} style={{ marginBottom: 6 }}>
                {isUrdu ? 'شہر' : 'City'}
              </AppText>
              <TextInput
                value={editCity}
                onChangeText={setEditCity}
                placeholder={isUrdu ? 'شہر کا نام' : 'Enter city'}
                placeholderTextColor={isDark ? '#6B7280' : '#9CA3AF'}
                style={[
                  styles.inputField,
                  {
                    color: isDark ? '#FFFFFF' : '#111827',
                    backgroundColor: isDark ? '#374151' : '#F9FAFB',
                    borderColor: isDark ? '#4B5563' : '#E5E7EB',
                    textAlign: isRTL ? 'right' : 'left',
                  },
                ]}
              />
            </View>

            <Button
              title={isUrdu ? 'تبدیلیاں محفوظ کریں' : 'Save Changes'}
              onPress={handleSaveProfile}
              variant="primary"
              style={{ marginTop: 20, borderRadius: 8 }}
            />
          </View>
        </View>
      </Modal>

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
    paddingTop: 8,
  },
  greetingRedBoxWrapper: {
    marginBottom: 8,
  },
  greetingRedBox: {
    backgroundColor: '#DC2626',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 11,
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
    elevation: 5,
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
  },
  avatarWrap: {
    position: 'relative',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  avatarImg: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#F3F4F6',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 13,
    height: 13,
    borderRadius: 6.5,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  headerTextWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  userNameText: {
    fontSize: 18.5,
    lineHeight: 22,
    color: '#FFFFFF',
    marginBottom: 2,
  },
  locationRow: {
    alignItems: 'center',
    marginBottom: 3,
  },
  locationText: {
    fontSize: 12,
    color: '#FFFFFF',
  },
  ratingRowUnderLocation: {
    alignItems: 'center',
    gap: 3,
  },
  ratingScore: {
    fontSize: 11.5,
    includeFontPadding: false,
    color: '#FFFFFF',
  },
  jobsCount: {
    fontSize: 11,
    includeFontPadding: false,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  optionsList: {
    width: '100%',
    paddingTop: 4,
  },
  sectionHeaderWrap: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 6,
  },
  sectionTitle: {
    fontSize: 12,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  optionRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 18,
    minHeight: 54,
  },
  optionTextWrap: {
    flex: 1,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    borderRadius: 14,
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
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DC2626',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 20,
    marginBottom: 24,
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

export default ProfileScreen;
