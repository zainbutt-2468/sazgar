import React, { useState, useMemo } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  useWindowDimensions,
  TouchableWithoutFeedback,
  Keyboard,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '../../theme/ThemeContext';
import { AppText } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { AuthHeader } from '../../components/ui/AuthHeader';
import { useScreenNavBar } from '../../utils/navigationBarController';
import { useToast } from '../../components/ui/Toast';
import { fontFamilies } from '../../theme/typography';
import {
  PROVINCES,
  getCitiesByProvince,
  Province,
  City,
} from '../../data/locations';
import { AvatarPickerModal } from '../../components/profile/AvatarPickerModal';
import { LocationPickerModal, LocationItem } from '../../components/profile/LocationPickerModal';

export interface UserProfileData {
  name: string;
  avatarUri?: string;
  avatarKey: string;
  province: string;
  city: string;
  role?: 'customer' | 'worker';
}

export interface CompleteProfileScreenProps {
  initialRole?: 'customer' | 'worker';
  onBack?: () => void;
  onCompleteProfile: (profile: UserProfileData) => void;
}

export const CompleteProfileScreen: React.FC<CompleteProfileScreenProps> = ({
  initialRole = 'customer',
  onBack,
  onCompleteProfile,
}) => {
  const { colors } = useTheme();
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { showToast } = useToast();

  // Role preset avatars (for preview resolution)
  const roleAvatars = useMemo(() => {
    if (initialRole === 'worker') {
      return [
        {
          key: 'worker',
          title: 'Worker 3D',
          source: require('../../../assets/icons/worker.png'),
        },
        {
          key: 'default',
          title: 'Default Avatar',
          source: require('../../../assets/icons/user-default.png'),
        },
      ];
    }
    return [
      {
        key: 'customer',
        title: 'Customer 3D',
        source: require('../../../assets/icons/customer.png'),
      },
      {
        key: 'default',
        title: 'Default Avatar',
        source: require('../../../assets/icons/user-default.png'),
      },
    ];
  }, [initialRole]);

  // Selected avatar state
  const [selectedAvatarKey, setSelectedAvatarKey] = useState<string>(
    initialRole === 'worker' ? 'worker' : 'customer'
  );
  const [customAvatarUri, setCustomAvatarUri] = useState<string | null>(null);

  // Form inputs
  const [name, setName] = useState('');
  const [selectedProvince, setSelectedProvince] = useState<Province | null>(null);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [isNameFocused, setIsNameFocused] = useState(false);
  const [loading, setLoading] = useState(false);

  // Modal visibilities
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [isProvinceModalOpen, setIsProvinceModalOpen] = useState(false);
  const [isCityModalOpen, setIsCityModalOpen] = useState(false);

  // Keep Android system navigation bar pure white with dark buttons
  useScreenNavBar('#FFFFFF', 'dark');

  // Exact native layout measurements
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

  // Heading sizes matching all screens
  const titleFontSize = isSmall ? 25 : isTablet ? 31 : 28;
  const titleLineHeight = isSmall ? 32 : isTablet ? 38 : 35;

  // Safe bottom padding for fixed footer
  const footerBottomPadding = insets.bottom > 0 ? insets.bottom + 8 : 16;

  // Compute currently displayed avatar image
  const displayAvatar = useMemo(() => {
    if (customAvatarUri) {
      return { uri: customAvatarUri };
    }
    const found = roleAvatars.find((a) => a.key === selectedAvatarKey);
    return found ? found.source : roleAvatars[0].source;
  }, [customAvatarUri, selectedAvatarKey, roleAvatars]);

  // Cities from locations.ts for selected province
  const provinceCities = useMemo(() => {
    if (!selectedProvince) return [];
    return getCitiesByProvince(selectedProvince.id);
  }, [selectedProvince]);

  // Formatted items for reusable LocationPickerModal (English only)
  const provinceItems: LocationItem[] = useMemo(() => {
    return PROVINCES.map((p) => ({
      id: p.id,
      name: p.name,
    }));
  }, []);

  const cityItems: LocationItem[] = useMemo(() => {
    return provinceCities.map((c) => ({
      id: c.id,
      name: c.name,
    }));
  }, [provinceCities]);

  // Default Image Picker (allows editing with native cropper)
  const handlePickCustomImage = async () => {
    try {
      const permissionResult =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permissionResult.granted) {
        showToast({
          type: 'warning',
          title: 'Permission Required',
          message: 'Please allow gallery access to upload your photo',
        });
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.9,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setCustomAvatarUri(result.assets[0].uri);
        setSelectedAvatarKey('custom');
        setIsAvatarModalOpen(false);
        showToast({
          type: 'success',
          title: 'Photo Selected',
          message: 'Profile photo updated successfully',
        });
      }
    } catch (error) {
      showToast({
        type: 'error',
        title: 'Upload Failed',
        message: 'Could not select photo from gallery',
      });
    }
  };

  const handleSelectProvince = (item: LocationItem) => {
    const prov = PROVINCES.find((p) => p.id === item.id) || null;
    setSelectedProvince(prov);
    setSelectedCity(null); // Reset city when province changes
    setIsProvinceModalOpen(false);
  };

  const handleSelectCity = (item: LocationItem) => {
    const c = provinceCities.find((ci) => ci.id === item.id) || null;
    setSelectedCity(c);
    setIsCityModalOpen(false);
  };

  const handleCityPress = () => {
    if (!selectedProvince) {
      showToast({
        type: 'warning',
        title: 'Province Required',
        message: 'Please select a province first',
      });
      return;
    }
    setIsCityModalOpen(true);
  };

  const handleSubmit = () => {
    const trimmedName = name.trim();
    if (!trimmedName || trimmedName.length < 2) {
      showToast({
        type: 'warning',
        title: 'Name Required',
        message: 'Please enter your full name (at least 2 characters)',
      });
      return;
    }

    if (!selectedProvince) {
      showToast({
        type: 'warning',
        title: 'Province Required',
        message: 'Please choose your province',
      });
      setIsProvinceModalOpen(true);
      return;
    }

    if (!selectedCity) {
      showToast({
        type: 'warning',
        title: 'City Required',
        message: 'Please choose your city',
      });
      setIsCityModalOpen(true);
      return;
    }

    Keyboard.dismiss();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      onCompleteProfile({
        name: trimmedName,
        avatarUri: customAvatarUri || undefined,
        avatarKey: selectedAvatarKey,
        province: selectedProvince.name,
        city: selectedCity.name,
        role: initialRole,
      });
    }, 600);
  };

  return (
    <View style={styles.container} onLayout={onLayout}>
      <StatusBar
        barStyle="dark-content"
      />

      {/* Header: Sazgar Logo + Back Button */}
      <AuthHeader onBack={onBack} showBack={Boolean(onBack)} />

      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.innerContainer}>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={[
              styles.scrollContent,
              { paddingHorizontal: horizontalPadding },
            ]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >

            {/* Title with "Profile" in Red */}
            <View style={styles.headingSection}>
              <AppText
                variant="h1"
                weight="bold"
                color="#111827"
                style={[
                  styles.titleText,
                  { fontSize: titleFontSize, lineHeight: titleLineHeight },
                ]}
              >
                {'Complete Your '}
                <AppText
                  variant="h1"
                  weight="bold"
                  color={colors.primary}
                  style={{ fontSize: titleFontSize, lineHeight: titleLineHeight }}
                >
                  Profile
                </AppText>
              </AppText>
              <AppText
                variant="bodyMedium"
                color="#6B7280"
                style={styles.subtitleText}
              >
                Set up your profile picture, full name, and location to get started
              </AppText>
            </View>

            {/* Profile Avatar Upload Section */}
            <View style={[styles.avatarSection, { marginVertical: isSmall ? 18 : 24 }]}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => setIsAvatarModalOpen(true)}
                style={styles.avatarTouchable}
              >
                <View style={styles.avatarCircle}>
                  <Image
                    source={displayAvatar}
                    style={styles.avatarImg}
                    resizeMode="cover"
                  />
                </View>

                {/* Camera / Edit Badge in Red */}
                <View style={[styles.cameraBadge, { backgroundColor: colors.primary }]}>
                  <Ionicons name="camera" size={15} color="#FFFFFF" />
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => setIsAvatarModalOpen(true)}
              >
                <AppText
                  variant="caption"
                  weight="semiBold"
                  color={colors.primary}
                  style={styles.avatarHintText}
                >
                  Change Profile Photo
                </AppText>
              </TouchableOpacity>
            </View>

            {/* Form Fields */}
            <View style={styles.formSection}>
              {/* Field 1: Full Name with user icon */}
              <View style={styles.inputGroup}>
                <AppText
                  variant="bodyMedium"
                  weight="semiBold"
                  color="#374151"
                  style={styles.fieldLabel}
                >
                  Full Name
                </AppText>
                <View
                  style={[
                    styles.inputContainer,
                    isNameFocused && styles.inputContainerFocused,
                  ]}
                >
                  <Image
                    source={require('../../../assets/icons/icon-user.png')}
                    style={[
                      styles.fieldIconImg,
                      { tintColor: isNameFocused ? colors.primary : '#9CA3AF' },
                    ]}
                    resizeMode="contain"
                  />
                  <TextInput
                    style={styles.textInput}
                    placeholder="e.g. Muhammad Ali"
                    placeholderTextColor="#9CA3AF"
                    value={name}
                    onChangeText={setName}
                    onFocus={() => setIsNameFocused(true)}
                    onBlur={() => setIsNameFocused(false)}
                    autoCapitalize="words"
                    maxLength={40}
                  />
                </View>
              </View>

              {/* Field 2: Province Selector with map icon */}
              <View style={styles.inputGroup}>
                <AppText
                  variant="bodyMedium"
                  weight="semiBold"
                  color="#374151"
                  style={styles.fieldLabel}
                >
                  Province
                </AppText>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setIsProvinceModalOpen(true)}
                  style={[
                    styles.inputContainer,
                    Boolean(selectedProvince) && styles.inputContainerActive,
                  ]}
                >
                  <Image
                    source={require('../../../assets/icons/icon-map.png')}
                    style={[
                      styles.fieldIconImg,
                      { tintColor: selectedProvince ? colors.primary : '#9CA3AF' },
                    ]}
                    resizeMode="contain"
                  />
                  <AppText
                    variant="bodyMedium"
                    weight={selectedProvince ? 'medium' : 'regular'}
                    color={selectedProvince ? '#111827' : '#9CA3AF'}
                    style={styles.selectorText}
                  >
                    {selectedProvince ? selectedProvince.name : 'Select your province'}
                  </AppText>
                  <Ionicons name="chevron-down" size={18} color="#6B7280" />
                </TouchableOpacity>
              </View>

              {/* Field 3: City Selector with pin icon (ONLY clickable if province is selected) */}
              <View style={styles.inputGroup}>
                <AppText
                  variant="bodyMedium"
                  weight="semiBold"
                  color="#374151"
                  style={styles.fieldLabel}
                >
                  City
                </AppText>
                <TouchableOpacity
                  activeOpacity={selectedProvince ? 0.8 : 1}
                  onPress={handleCityPress}
                  disabled={!selectedProvince}
                  style={[
                    styles.inputContainer,
                    !selectedProvince && styles.inputContainerDisabled,
                    Boolean(selectedCity) && styles.inputContainerActive,
                  ]}
                >
                  <Image
                    source={require('../../../assets/icons/icon-pin.png')}
                    style={[
                      styles.fieldIconImg,
                      { tintColor: selectedCity ? colors.primary : '#9CA3AF' },
                    ]}
                    resizeMode="contain"
                  />
                  <AppText
                    variant="bodyMedium"
                    weight={selectedCity ? 'medium' : 'regular'}
                    color={selectedCity ? '#111827' : '#9CA3AF'}
                    style={styles.selectorText}
                  >
                    {selectedCity
                      ? selectedCity.name
                      : selectedProvince
                      ? 'Select your city'
                      : 'Select province first'}
                  </AppText>
                  <Ionicons
                    name="chevron-down"
                    size={18}
                    color={selectedProvince ? '#6B7280' : '#D1D5DB'}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>

          {/* Fixed Footer with Red Action Button */}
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
              title="Save & Continue"
              variant="primary"
              size="md"
              loading={loading}
              onPress={handleSubmit}
              fullWidth
              style={[
                styles.continueBtn,
                { shadowColor: colors.primary, backgroundColor: colors.primary },
              ]}
              textStyle={styles.continueBtnText}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>

      {/* Component 1: Avatar Picker Modal (Role-specific + Clean Upload card) */}
      <AvatarPickerModal
        visible={isAvatarModalOpen}
        role={initialRole}
        selectedAvatarKey={selectedAvatarKey}
        customAvatarUri={customAvatarUri}
        onSelectPreset={(key) => {
          setCustomAvatarUri(null);
          setSelectedAvatarKey(key);
          setIsAvatarModalOpen(false);
        }}
        onPressUploadPhoto={handlePickCustomImage}
        onClose={() => setIsAvatarModalOpen(false)}
      />

      {/* Component 2: Province Picker Modal (No icons next to items, red selected state) */}
      <LocationPickerModal
        visible={isProvinceModalOpen}
        title="Select Province"
        subtitle="Choose your province of residence"
        searchPlaceholder="Search province..."
        items={provinceItems}
        selectedId={selectedProvince?.id}
        onSelect={handleSelectProvince}
        onClose={() => setIsProvinceModalOpen(false)}
      />

      {/* Component 3: City Picker Modal (No icons next to items, red selected state) */}
      <LocationPickerModal
        visible={isCityModalOpen}
        title="Select City"
        subtitle={selectedProvince ? `Cities in ${selectedProvince.name}` : undefined}
        searchPlaceholder="Search city..."
        items={cityItems}
        selectedId={selectedCity?.id}
        onSelect={handleSelectCity}
        onClose={() => setIsCityModalOpen(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 12,
    paddingBottom: 28,
  },
  headingSection: {
    marginTop: 18,
    marginBottom: 4,
  },
  titleText: {
    letterSpacing: -0.5,
  },
  subtitleText: {
    marginTop: 8,
    lineHeight: 22,
  },
  avatarSection: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarTouchable: {
    position: 'relative',
  },
  avatarCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#F3F4F6',
    borderWidth: 3,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2.5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  avatarHintText: {
    marginTop: 10,
    letterSpacing: 0.2,
  },
  formSection: {
    gap: 16,
    marginTop: 6,
  },
  inputGroup: {
    gap: 6,
  },
  fieldLabel: {
    marginLeft: 2,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
  },
  inputContainerFocused: {
    borderColor: '#E11D2E',
    backgroundColor: '#FFFFFF',
  },
  inputContainerActive: {
    borderColor: '#D1D5DB',
  },
  inputContainerDisabled: {
    backgroundColor: '#F9FAFB',
    borderColor: '#E5E7EB',
    opacity: 0.6,
  },
  fieldIconImg: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    height: '100%',
    fontSize: 15,
    color: '#111827',
    fontFamily: fontFamilies.regular,
  },
  selectorText: {
    flex: 1,
    fontSize: 15,
  },
  bottomContainer: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  continueBtn: {
    height: 50,
    borderRadius: 8,
  },
  continueBtnText: {
    fontSize: 15.5,
    letterSpacing: 0.2,
  },
});
