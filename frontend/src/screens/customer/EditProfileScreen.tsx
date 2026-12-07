import React, { useState, useMemo } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  TextInput,
  useWindowDimensions,
  Keyboard,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../components/ui/Toast';
import { playNotificationSound } from '../../utils/soundHelper';
import { UserProfileData } from '../auth/CompleteProfileScreen';
import { AvatarPickerModal } from '../../components/profile/AvatarPickerModal';
import { LocationPickerModal, LocationItem } from '../../components/profile/LocationPickerModal';
import { PROVINCES, CITIES, Province, City, getCitiesByProvince } from '../../data/locations';
import { fontFamilies } from '../../theme/typography';

export interface EditProfileScreenProps {
  userProfile?: UserProfileData;
  rating?: number;
  completedJobs?: number;
  onBack: () => void;
  onSave: (updated: UserProfileData) => void;
}

export const EditProfileScreen: React.FC<EditProfileScreenProps> = ({
  userProfile,
  rating = 4.9,
  completedJobs = 32,
  onBack,
  onSave,
}) => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const { showToast } = useToast();

  const isUrdu = language === 'ur';

  // Baseline Initial Values (for change detection)
  const initialName = userProfile?.name || 'Muhammad Ali';
  const initialAvatarKey = userProfile?.avatarKey || 'customer';
  const initialAvatarUri = userProfile?.avatarUri || null;

  // State: Name
  const [name, setName] = useState<string>(initialName);
  const [isNameFocused, setIsNameFocused] = useState<boolean>(false);

  // State: Avatar
  const [avatarKey, setAvatarKey] = useState<string>(initialAvatarKey);
  const [customAvatarUri, setCustomAvatarUri] = useState<string | null>(initialAvatarUri);

  // State: Province
  const initialProvince = useMemo(() => {
    const provName = userProfile?.province || 'Punjab';
    return (
      PROVINCES.find(
        (p) =>
          p.name.toLowerCase() === provName.toLowerCase() ||
          p.nameUrdu === provName ||
          p.id.toLowerCase() === provName.toLowerCase()
      ) || PROVINCES[0]
    );
  }, [userProfile?.province]);

  const [selectedProvince, setSelectedProvince] = useState<Province>(initialProvince);

  // State: City (filtered strictly by initialProvince)
  const initialCity = useMemo(() => {
    const cityName = userProfile?.city || 'Lahore';
    const provCities = getCitiesByProvince(initialProvince.id);
    return (
      provCities.find(
        (c) =>
          c.name.toLowerCase() === cityName.toLowerCase() ||
          c.nameUrdu === cityName ||
          c.id.toLowerCase() === cityName.toLowerCase()
      ) ||
      provCities[0] ||
      CITIES[0]
    );
  }, [userProfile?.city, initialProvince.id]);

  const [selectedCity, setSelectedCity] = useState<City>(initialCity);

  // Modals visibility
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState<boolean>(false);
  const [isProvinceModalOpen, setIsProvinceModalOpen] = useState<boolean>(false);
  const [isCityModalOpen, setIsCityModalOpen] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  // Change Detection: Save button disabled until changes exist
  const hasChanges = useMemo(() => {
    const nameChanged = name.trim() !== initialName.trim();
    const provinceChanged = selectedProvince.id !== initialProvince.id;
    const cityChanged = selectedCity.id !== initialCity.id;
    const avatarKeyChanged = avatarKey !== initialAvatarKey;
    const avatarUriChanged = customAvatarUri !== initialAvatarUri;

    return nameChanged || provinceChanged || cityChanged || avatarKeyChanged || avatarUriChanged;
  }, [
    name,
    initialName,
    selectedProvince.id,
    initialProvince.id,
    selectedCity.id,
    initialCity.id,
    avatarKey,
    initialAvatarKey,
    customAvatarUri,
    initialAvatarUri,
  ]);

  // Dynamic Avatar Source
  const avatarSource = useMemo(() => {
    if (customAvatarUri) {
      return { uri: customAvatarUri };
    }
    if (avatarKey === 'worker' || userProfile?.role === 'worker') {
      return require('../../../assets/icons/worker.png');
    }
    if (avatarKey === 'default') {
      return require('../../../assets/icons/user-default.png');
    }
    return require('../../../assets/icons/customer.png');
  }, [customAvatarUri, avatarKey, userProfile?.role]);

  // All Provinces: Single language only
  const provinceItems: LocationItem[] = useMemo(() => {
    return PROVINCES.map((p) => ({
      id: p.id,
      name: isUrdu ? p.nameUrdu : p.name,
    }));
  }, [isUrdu]);

  // Filtered Cities for currently selected province only: Single language
  const provinceCities = useMemo(() => {
    return getCitiesByProvince(selectedProvince.id);
  }, [selectedProvince.id]);

  const cityItems: LocationItem[] = useMemo(() => {
    return provinceCities.map((c) => ({
      id: c.id,
      name: isUrdu ? c.nameUrdu : c.name,
    }));
  }, [provinceCities, isUrdu]);

  // Image Upload handler
  const handlePickCustomImage = async () => {
    setIsAvatarModalOpen(false);
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        showToast({
          type: 'warning',
          title: isUrdu ? 'اجازت درکار ہے' : 'Permission Required',
          message: isUrdu
            ? 'تصویر اپلوڈ کرنے کیلئے گیلری کی اجازت دیں'
            : 'Please allow gallery access to upload your profile photo',
        });
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.85,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setCustomAvatarUri(result.assets[0].uri);
        showToast({
          type: 'success',
          title: isUrdu ? 'تصویر منتخب ہو گئی' : 'Photo Selected',
          message: isUrdu ? 'پروفائل تصویر اپڈیٹ ہو گئی' : 'Profile photo updated',
        });
      }
    } catch {
      showToast({
        type: 'error',
        title: isUrdu ? 'غلطی' : 'Error',
        message: isUrdu ? 'تصویر منتخب نہیں ہو سکی' : 'Failed to pick image',
      });
    }
  };

  // Save changes handler
  const handleSave = () => {
    if (!hasChanges) return;

    const trimmedName = name.trim();
    if (!trimmedName) {
      showToast({
        type: 'error',
        title: isUrdu ? 'غلطی' : 'Validation Error',
        message: isUrdu ? 'براہِ کرم اپنا نام درج کریں' : 'Please enter your full name',
      });
      return;
    }

    Keyboard.dismiss();
    setIsSaving(true);

    const updatedProfile: UserProfileData = {
      name: trimmedName,
      avatarKey,
      avatarUri: customAvatarUri || undefined,
      province: selectedProvince.name,
      city: selectedCity.name,
      role: userProfile?.role || 'customer',
    };

    setTimeout(() => {
      setIsSaving(false);
      onSave(updatedProfile);
      playNotificationSound();
      showToast({
        type: 'success',
        title: isUrdu ? 'پروفائل اپڈیٹ ہو گئی!' : 'Profile Updated',
        message: isUrdu
          ? 'آپ کی معلومات کامیابی سے محفوظ ہو گئی ہیں۔'
          : 'Your profile changes have been successfully saved.',
      });
    }, 150);
  };

  const isTablet = width > 550;
  const horizontalPadding = isTablet ? 28 : 20;
  const iconTintColor = isDark ? '#D1D5DB' : '#374151';

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? '#111827' : '#F9FAFB' },
      ]}
    >
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Top Header matching app standard (NO theme/language buttons here) */}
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
        {/* Back Button */}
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

        {/* Centered Title */}
        <AppText
          variant="h3"
          weight="bold"
          color={isDark ? '#FFFFFF' : '#111827'}
          numberOfLines={1}
          align="center"
          style={styles.headerTitle}
        >
          {isUrdu ? 'پروفائل میں ترمیم' : 'Edit Profile'}
        </AppText>

        {/* Symmetrical placeholder */}
        <View style={{ width: 38 }} />
      </View>

      {/* Scrollable Form Content */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: horizontalPadding,
            paddingBottom: insets.bottom + 100,
          },
        ]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        nestedScrollEnabled={true}
        alwaysBounceVertical={true}
      >
        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setIsAvatarModalOpen(true)}
            style={styles.avatarTouchArea}
          >
            <View
              style={[
                styles.avatarWrapper,
                {
                  borderColor: isDark ? '#374151' : '#FFFFFF',
                  backgroundColor: isDark ? '#1F2937' : '#E5E7EB',
                },
              ]}
            >
              <Image source={avatarSource} style={styles.avatarImage} resizeMode="cover" />
              <View style={styles.onlineBadge} />
            </View>

            {/* Camera Overlay Icon */}
            <View style={styles.cameraBadge}>
              <Ionicons name="camera" size={15} color="#FFFFFF" />
            </View>
          </TouchableOpacity>

          <AppText
            variant="caption"
            weight="medium"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={{ marginTop: 8 }}
          >
            {isUrdu ? 'تصویر تبدیل کرنے کیلئے ٹیپ کریں' : 'Tap to change profile picture'}
          </AppText>
        </View>

        {/* Professional Minimal Stats Bar (Open icons: Star in Orange, Checkmark in Green, no boxes) */}
        <View
          style={[
            styles.statsBar,
            {
              backgroundColor: isDark ? '#1F2937' : '#F9FAFB',
              borderColor: isDark ? '#374151' : '#E5E7EB',
              flexDirection: isRTL ? 'row-reverse' : 'row',
            },
          ]}
        >
          {/* 1. Rating Stat */}
          <View style={styles.statCol}>
            <View
              style={[
                styles.statHeaderRow,
                { flexDirection: isRTL ? 'row-reverse' : 'row' },
              ]}
            >
              <Image
                source={require('../../../assets/icons/profile-star.png')}
                style={[
                  styles.openStatIcon,
                  { tintColor: '#F97316' },
                  isRTL ? { marginLeft: 7 } : { marginRight: 7 },
                ]}
                resizeMode="contain"
              />
              <AppText
                variant="h2"
                weight="bold"
                color={isDark ? '#FFFFFF' : '#111827'}
                style={styles.statValueText}
              >
                {rating.toFixed(1)}
              </AppText>
            </View>
            <AppText
              variant="caption"
              weight="medium"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              style={styles.statLabelText}
            >
              {isUrdu ? 'گاہک کی ریٹنگ' : 'Customer Rating'}
            </AppText>
          </View>

          {/* Vertical Divider */}
          <View
            style={[
              styles.statVerticalDivider,
              { backgroundColor: isDark ? '#374151' : '#E5E7EB' },
            ]}
          />

          {/* 2. Completed Jobs Stat */}
          <View style={styles.statCol}>
            <View
              style={[
                styles.statHeaderRow,
                { flexDirection: isRTL ? 'row-reverse' : 'row' },
              ]}
            >
              <Image
                source={require('../../../assets/icons/profile-completed.png')}
                style={[
                  styles.openStatIcon,
                  { tintColor: '#16A34A' },
                  isRTL ? { marginLeft: 7 } : { marginRight: 7 },
                ]}
                resizeMode="contain"
              />
              <AppText
                variant="h2"
                weight="bold"
                color={isDark ? '#FFFFFF' : '#111827'}
                style={styles.statValueText}
              >
                {completedJobs}
              </AppText>
            </View>
            <AppText
              variant="caption"
              weight="medium"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              style={styles.statLabelText}
            >
              {isUrdu ? 'مکمل شدہ جابز' : 'Completed Jobs'}
            </AppText>
          </View>
        </View>

        {/* Clean Individual Fields directly on page layout */}
        <View style={styles.formContainer}>
          {/* 1. Full Name Field */}
          <View style={styles.inputGroup}>
            <AppText
              variant="caption"
              weight="bold"
              color={isDark ? '#D1D5DB' : '#374151'}
              style={[styles.fieldLabel, { textAlign: isRTL ? 'right' : 'left' }]}
            >
              {isUrdu ? 'پورا نام' : 'Full Name'}
            </AppText>

            <View
              style={[
                styles.fieldBox,
                {
                  backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                  borderColor: isNameFocused
                    ? '#DC2626'
                    : isDark
                    ? '#374151'
                    : '#E5E7EB',
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                },
              ]}
            >
              <Image
                source={require('../../../assets/icons/profile-user.png')}
                style={[
                  styles.fieldIcon,
                  {
                    tintColor: iconTintColor,
                    marginRight: isRTL ? 0 : 10,
                    marginLeft: isRTL ? 10 : 0,
                  },
                ]}
                resizeMode="contain"
              />

              <TextInput
                value={name}
                onChangeText={setName}
                onFocus={() => setIsNameFocused(true)}
                onBlur={() => setIsNameFocused(false)}
                placeholder={isUrdu ? 'اپنا پورا نام درج کریں' : 'Enter full name'}
                placeholderTextColor={isDark ? '#6B7280' : '#9CA3AF'}
                style={[
                  styles.textInput,
                  {
                    color: isDark ? '#FFFFFF' : '#111827',
                    fontFamily: fontFamilies.regular,
                    textAlign: isRTL ? 'right' : 'left',
                  },
                ]}
              />

              {name.length > 0 && (
                <TouchableOpacity
                  onPress={() => setName('')}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Ionicons
                    name="close-circle"
                    size={18}
                    color={isDark ? '#6B7280' : '#9CA3AF'}
                  />
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* 2. Province Selector */}
          <View style={styles.inputGroup}>
            <AppText
              variant="caption"
              weight="bold"
              color={isDark ? '#D1D5DB' : '#374151'}
              style={[styles.fieldLabel, { textAlign: isRTL ? 'right' : 'left' }]}
            >
              {isUrdu ? 'صوبہ' : 'Province'}
            </AppText>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setIsProvinceModalOpen(true)}
              style={[
                styles.fieldBox,
                {
                  backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                  borderColor: isDark ? '#374151' : '#E5E7EB',
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                },
              ]}
            >
              <Image
                source={require('../../../assets/icons/province-map.png')}
                style={[
                  styles.fieldIcon,
                  {
                    tintColor: iconTintColor,
                    marginRight: isRTL ? 0 : 10,
                    marginLeft: isRTL ? 10 : 0,
                  },
                ]}
                resizeMode="contain"
              />

              <AppText
                variant="bodyLarge"
                weight="medium"
                color={isDark ? '#FFFFFF' : '#111827'}
                style={[styles.fieldValueText, { textAlign: isRTL ? 'right' : 'left' }]}
              >
                {isUrdu ? selectedProvince.nameUrdu : selectedProvince.name}
              </AppText>

              <Ionicons
                name={isRTL ? 'chevron-back' : 'chevron-forward'}
                size={18}
                color={isDark ? '#6B7280' : '#9CA3AF'}
              />
            </TouchableOpacity>
          </View>

          {/* 3. City Selector */}
          <View style={styles.inputGroup}>
            <AppText
              variant="caption"
              weight="bold"
              color={isDark ? '#D1D5DB' : '#374151'}
              style={[styles.fieldLabel, { textAlign: isRTL ? 'right' : 'left' }]}
            >
              {isUrdu ? 'شہر' : 'City'}
            </AppText>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setIsCityModalOpen(true)}
              style={[
                styles.fieldBox,
                {
                  backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                  borderColor: isDark ? '#374151' : '#E5E7EB',
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                },
              ]}
            >
              <Image
                source={require('../../../assets/icons/city-pin.png')}
                style={[
                  styles.fieldIcon,
                  {
                    tintColor: iconTintColor,
                    marginRight: isRTL ? 0 : 10,
                    marginLeft: isRTL ? 10 : 0,
                  },
                ]}
                resizeMode="contain"
              />

              <AppText
                variant="bodyLarge"
                weight="medium"
                color={isDark ? '#FFFFFF' : '#111827'}
                style={[styles.fieldValueText, { textAlign: isRTL ? 'right' : 'left' }]}
              >
                {isUrdu ? selectedCity.nameUrdu : selectedCity.name}
              </AppText>

              <Ionicons
                name={isRTL ? 'chevron-back' : 'chevron-forward'}
                size={18}
                color={isDark ? '#6B7280' : '#9CA3AF'}
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Fixed Bottom Save Button (Disabled until changes made) */}
      <View
        style={[
          styles.fixedFooter,
          {
            paddingBottom: insets.bottom > 0 ? insets.bottom + 8 : 16,
            backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
            borderTopColor: isDark ? '#374151' : '#E5E7EB',
          },
        ]}
      >
        <Button
          title={isUrdu ? 'تبدیلیاں محفوظ کریں' : 'Save Changes'}
          onPress={handleSave}
          disabled={!hasChanges || isSaving}
          loading={isSaving}
          variant="primary"
          style={[
            styles.saveButton,
            {
              opacity: hasChanges && !isSaving ? 1 : 0.45,
            },
          ]}
        />
      </View>

      {/* Avatar Picker Modal */}
      <AvatarPickerModal
        visible={isAvatarModalOpen}
        role={userProfile?.role || 'customer'}
        selectedAvatarKey={avatarKey}
        customAvatarUri={customAvatarUri}
        onSelectPreset={(key) => {
          setAvatarKey(key);
          setCustomAvatarUri(null);
        }}
        onPressUploadPhoto={handlePickCustomImage}
        onClose={() => setIsAvatarModalOpen(false)}
      />

      {/* Province Picker Modal */}
      <LocationPickerModal
        visible={isProvinceModalOpen}
        title={isUrdu ? 'صوبہ منتخب کریں' : 'Select Province'}
        searchPlaceholder={isUrdu ? 'صوبہ تلاش کریں...' : 'Search province...'}
        items={provinceItems}
        selectedId={selectedProvince.id}
        onSelect={(item) => {
          const found = PROVINCES.find((p) => p.id === item.id);
          if (found) {
            setSelectedProvince(found);
            // Auto-select first city of newly selected province if current city is in another province
            if (selectedCity.provinceId !== found.id) {
              const matchedCities = CITIES.filter((c) => c.provinceId === found.id);
              if (matchedCities.length > 0) {
                setSelectedCity(matchedCities[0]);
              }
            }
          }
          setIsProvinceModalOpen(false);
        }}
        onClose={() => setIsProvinceModalOpen(false)}
      />

        {/* City Picker Modal (Filtered strictly to selected province) */}
      <LocationPickerModal
        visible={isCityModalOpen}
        title={isUrdu ? 'شہر منتخب کریں' : 'Select City'}
        searchPlaceholder={isUrdu ? 'شہر تلاش کریں...' : 'Search city...'}
        items={cityItems}
        selectedId={selectedCity.id}
        onSelect={(item) => {
          const found = provinceCities.find((c) => c.id === item.id) || CITIES.find((c) => c.id === item.id);
          if (found) {
            setSelectedCity(found);
          }
          setIsCityModalOpen(false);
        }}
        onClose={() => setIsCityModalOpen(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    marginHorizontal: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 16,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 22,
    paddingTop: 4,
  },
  avatarTouchArea: {
    position: 'relative',
  },
  avatarWrapper: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 3,
    right: 3,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#DC2626',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  statsBar: {
    width: '100%',
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  statCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statHeaderRow: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValueText: {
    fontSize: 20,
    lineHeight: 25,
  },
  statLabelText: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  statVerticalDivider: {
    width: 1,
    height: 32,
    marginHorizontal: 8,
  },
  openStatIcon: {
    width: 20,
    height: 20,
  },
  formContainer: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: 12,
  },
  fieldLabel: {
    fontSize: 13,
    fontFamily: fontFamilies.medium,
    marginBottom: 6,
  },
  fieldBox: {
    borderWidth: 1.2,
    borderRadius: 8,
    paddingHorizontal: 14,
    height: 48,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 3,
    elevation: 1,
  },
  fieldIcon: {
    width: 18,
    height: 18,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    fontFamily: fontFamilies.regular,
    height: '100%',
    paddingVertical: 0,
  },
  fieldValueText: {
    flex: 1,
    fontSize: 15,
    fontFamily: fontFamilies.regular,
  },
  fixedFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 12,
    paddingHorizontal: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 8,
  },
  saveButton: {
    height: 48,
    borderRadius: 8,
  },
});

export default EditProfileScreen;
