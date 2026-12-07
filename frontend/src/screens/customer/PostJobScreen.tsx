import React, { useState, useRef, useMemo } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Platform,
  useWindowDimensions,
  Modal,
  Animated,
  Easing,
  Alert,
  Linking,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../components/ui/Toast';
import { fontFamilies } from '../../theme/typography';
import { playNotificationSound } from '../../utils/soundHelper';
import { UserProfileData } from '../auth/CompleteProfileScreen';
import { SERVICES } from '../../data/services';

export interface PostJobScreenProps {
  onBack: () => void;
  userProfile?: UserProfileData;
  onSuccessPost?: (jobData: JobPostData) => void;
  onOpenHome?: () => void;
  onOpenMyJobs?: () => void;
  onOpenChat?: () => void;
  onOpenProfile?: () => void;
}

export interface JobPostData {
  id: string;
  category: string;
  categoryName: string;
  title: string;
  description: string;
  mediaUris: { uri: string; type: 'image' | 'video' }[];
  city: string;
  address: string;
  urgency: 'immediate' | 'today' | 'flexible';
  scheduledDate?: string;
  scheduledTimeSlot?: string;
  createdAt: string;
}

export const PostJobScreen: React.FC<PostJobScreenProps> = ({
  onBack,
  userProfile,
  onSuccessPost,
  onOpenHome,
  onOpenMyJobs,
  onOpenChat,
  onOpenProfile,
}) => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const { showToast } = useToast();

  const isUrdu = language === 'ur';
  const isTablet = width > 550;
  const horizontalPadding = isTablet ? 28 : 16;

  // Categories list derived directly from services.ts (SERVICES)
  const categories = useMemo(() => {
    return SERVICES.map((s) => ({
      id: s.id,
      nameUr: s.nameUrdu,
      nameEn: s.name,
    }));
  }, []);

  // Form States
  const [selectedCategory, setSelectedCategory] = useState<string>(SERVICES[0]?.id || 'electrician');
  const [categoryModalVisible, setCategoryModalVisible] = useState<boolean>(false);
  const [mediaActionModal, setMediaActionModal] = useState<{ visible: boolean; type: 'image' | 'video' }>({
    visible: false,
    type: 'image',
  });
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [mediaList, setMediaList] = useState<{ uri: string; type: 'image' | 'video' }[]>([]);
  const [urgency, setUrgency] = useState<'immediate' | 'today' | 'flexible'>('today');
  const [selectedScheduleIndex, setSelectedScheduleIndex] = useState<number>(1); // Tomorrow by default
  const [selectedHour, setSelectedHour] = useState<number>(10);
  const [selectedMinute, setSelectedMinute] = useState<string>('00');
  const [selectedPeriod, setSelectedPeriod] = useState<'AM' | 'PM'>('AM');

  const availableHours = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const availableMinutes = ['00', '15', '30', '45'];

  // Custom 1-Week Schedule Generator (Next 7 days strictly: Day, Date, Month)
  const urduDays = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];
  const urduMonths = [
    'جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون',
    'جولائی', 'اگست', 'ستمبر', 'اکتوبر', 'نومبر', 'دسمبر',
  ];
  const enDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const enMonths = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];

  const weekScheduleOptions = useMemo(() => {
    const list = [];
    const baseDate = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() + i);

      const dayIdx = d.getDay();
      const monthIdx = d.getMonth();
      const dateNum = d.getDate();
      const year = d.getFullYear();

      let dayNameUr = urduDays[dayIdx];
      let dayNameEn = enDays[dayIdx];
      if (i === 0) {
        dayNameUr = 'آج';
        dayNameEn = 'Today';
      } else if (i === 1) {
        dayNameUr = 'کل';
        dayNameEn = 'Tomorrow';
      }

      list.push({
        index: i,
        dateNumber: dateNum,
        year,
        dayNameUr,
        dayNameEn,
        monthNameUr: urduMonths[monthIdx],
        monthNameEn: enMonths[monthIdx],
        formattedUr: `${dayNameUr}، ${dateNum} ${urduMonths[monthIdx]}`,
        formattedEn: `${dayNameEn}, ${dateNum} ${enMonths[monthIdx]}`,
      });
    }
    return list;
  }, []);

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [successModalVisible, setSuccessModalVisible] = useState<boolean>(false);
  const [createdJob, setCreatedJob] = useState<JobPostData | null>(null);

  const handleSelectCategory = (catId: string) => {
    setSelectedCategory(catId);
    setCategoryModalVisible(false);
  };

  // Live Location status
  const [liveLocationText, setLiveLocationText] = useState<string>(
    isUrdu ? '31.4707° N, 74.4108° E (لاہور، پنجاب)' : '31.4707° N, 74.4108° E (Lahore, Punjab)'
  );

  const activeCategoryObj = categories.find((c) => c.id === selectedCategory) || categories[0];
  const selectedCategoryName = isUrdu ? activeCategoryObj.nameUr : activeCategoryObj.nameEn;

  const promptOpenSettings = (targetName: string) => {
    Alert.alert(
      isUrdu ? 'اجازت درکار ہے' : 'Permission Required',
      isUrdu
        ? `${targetName} کی اجازت بند ہے۔ براہِ کرم ایپ سیٹنگز کھول کر اجازت کو آن کریں۔`
        : `${targetName} access is disabled. Please open App Settings to grant permission.`,
      [
        {
          text: isUrdu ? 'کینسل' : 'Cancel',
          style: 'cancel',
        },
        {
          text: isUrdu ? 'سیٹنگز کھولیں' : 'Open Settings',
          onPress: () => {
            Linking.openSettings().catch(() => {});
          },
        },
      ]
    );
  };

  // Media Pickers
  const pickMediaFromGallery = async (type: 'image' | 'video') => {
    try {
      let permission = await ImagePicker.getMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      }

      if (!permission.granted) {
        promptOpenSettings(isUrdu ? 'گیلری' : 'Gallery');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: type === 'video' ? ['videos'] : ['images'],
        quality: 0.8,
        allowsEditing: false,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        setMediaList((prev) => [...prev, { uri: asset.uri, type }]);
        showToast({
          type: 'success',
          title: isUrdu ? 'فائل منسلک' : 'Attached',
          message: type === 'video'
            ? (isUrdu ? 'ویڈیو منسلک ہو گئی ہے' : 'Video attached')
            : (isUrdu ? 'تصویر منسلک ہو گئی ہے' : 'Photo attached'),
        });
      }
    } catch {
      showToast({
        type: 'error',
        title: isUrdu ? 'غلطی' : 'Error',
        message: isUrdu ? 'فائل منتخب نہیں ہو سکی' : 'Failed to pick file',
      });
    }
  };

  const captureMediaFromCamera = async (type: 'image' | 'video') => {
    try {
      let permission = await ImagePicker.getCameraPermissionsAsync();
      if (!permission.granted) {
        permission = await ImagePicker.requestCameraPermissionsAsync();
      }

      if (!permission.granted) {
        promptOpenSettings(isUrdu ? 'کیمرہ' : 'Camera');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: type === 'video' ? ['videos'] : ['images'],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setMediaList((prev) => [...prev, { uri: result.assets[0].uri, type }]);
        showToast({
          type: 'success',
          title: isUrdu ? 'فائل محفوظ' : 'Captured',
          message: type === 'video'
            ? (isUrdu ? 'ویڈیو محفوظ ہو گئی' : 'Video recorded')
            : (isUrdu ? 'تصویر محفوظ ہو گئی' : 'Photo captured'),
        });
      }
    } catch {
      showToast({
        type: 'error',
        title: isUrdu ? 'غلطی' : 'Error',
        message: isUrdu ? 'کیمرہ نہیں کھل سکا' : 'Could not open camera',
      });
    }
  };

  const handleAddMedia = (type: 'image' | 'video') => {
    if (mediaList.length >= 5) {
      showToast({
        type: 'warning',
        title: isUrdu ? 'حد مکمل' : 'Limit Reached',
        message: isUrdu ? 'زیادہ سے زیادہ 5 فائلیں منسلک کی جا سکتی ہیں' : 'Maximum 5 files allowed',
      });
      return;
    }

    setMediaActionModal({ visible: true, type });
  };

  const handleRemoveMedia = (indexToRemove: number) => {
    setMediaList((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleRefreshLiveLocation = () => {
    setLiveLocationText(
      isUrdu
        ? '31.4707° N, 74.4108° E (لاہور، پنجاب - لائیو لوکیشن اپڈیٹڈ)'
        : '31.4707° N, 74.4108° E (Lahore, Punjab - Live Updated)'
    );
    showToast({
      type: 'success',
      title: isUrdu ? 'لائیو لوکیشن اپڈیٹ' : 'Live Location Updated',
      message: isUrdu ? 'جی پی ایس سے لائیو لوکیشن منسلک کر دی گئی ہے' : 'Live GPS coordinates attached',
    });
  };

  const handleSubmitJob = () => {
    if (!title.trim()) {
      showToast({
        type: 'error',
        title: isUrdu ? 'عنوان درکار ہے' : 'Title Required',
        message: isUrdu ? 'براہِ کرم جاب کا مختصر عنوان درج کریں' : 'Please provide a job title',
      });
      return;
    }

    if (!description.trim() || description.trim().length < 8) {
      showToast({
        type: 'error',
        title: isUrdu ? 'تفصیل درکار ہے' : 'Description Required',
        message: isUrdu ? 'براہِ کرم کام کی مختصر تفصیل درج کریں' : 'Please provide job details',
      });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const activeSchedule = weekScheduleOptions[selectedScheduleIndex];
      const scheduledDateString =
        urgency === 'flexible'
          ? (isUrdu ? activeSchedule.formattedUr : activeSchedule.formattedEn)
          : urgency === 'immediate'
          ? (isUrdu ? 'فوری ضرورت (2 گھنٹے میں)' : 'Emergency (Within 2 Hours)')
          : (isUrdu ? 'آج ہی (Today)' : 'Today');

      const newJob: JobPostData = {
        id: `SZ-${Math.floor(1000 + Math.random() * 9000)}`,
        category: selectedCategory,
        categoryName: selectedCategoryName,
        title: title.trim(),
        description: description.trim(),
        mediaUris: mediaList,
        city: userProfile?.city || 'Lahore',
        address: liveLocationText,
        urgency,
        scheduledDate: scheduledDateString,
        scheduledTimeSlot: undefined,
        createdAt: new Date().toLocaleDateString(),
      };

      setIsSubmitting(false);
      setCreatedJob(newJob);
      setSuccessModalVisible(true);
      playNotificationSound();
    }, 1000);
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#111827' : '#F9FAFB' }]}>
      {/* Top Header Bar */}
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
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onBack}
          style={styles.backButton}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Ionicons
            name={isRTL ? 'arrow-forward' : 'arrow-back'}
            size={24}
            color={isDark ? '#FFFFFF' : '#111827'}
          />
        </TouchableOpacity>

        <View style={styles.headerTitleWrap}>
          <AppText
            variant="h3"
            weight="bold"
            color={isDark ? '#FFFFFF' : '#111827'}
            align="center"
          >
            {isUrdu ? 'جاب پوسٹ کریں' : 'Post a Job'}
          </AppText>
        </View>

        <View style={{ width: 44 }} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.scrollContent,
          { paddingHorizontal: horizontalPadding, paddingBottom: Math.max(insets.bottom, 20) + 30 },
        ]}
      >
        {/* Section 1: Job Category Selector */}
        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              borderColor: isDark ? '#374151' : '#E5E7EB',
            },
          ]}
        >
          <AppText
            variant="bodyMedium"
            weight="bold"
            color={isDark ? '#F9FAFB' : '#111827'}
            style={{ textAlign: isRTL ? 'right' : 'left', marginBottom: 4 }}
          >
            {isUrdu ? 'جاب کی کیٹیگری' : 'Job Category'}
          </AppText>
          <AppText
            variant="caption"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={{ textAlign: isRTL ? 'right' : 'left', marginBottom: 10 }}
          >
            {isUrdu ? 'مطلوبہ کاریگر کی کیٹیگری منتخب کریں' : 'Select required category'}
          </AppText>

          {/* Clean Selector Box - Tapping opens Category Popup */}
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => setCategoryModalVisible(true)}
            style={[
              styles.dropdownBox,
              {
                backgroundColor: isDark ? '#374151' : '#F9FAFB',
                borderColor: categoryModalVisible ? '#DC2626' : isDark ? '#4B5563' : '#D1D5DB',
                flexDirection: isRTL ? 'row-reverse' : 'row',
              },
            ]}
          >
            <AppText
              variant="bodyMedium"
              weight="medium"
              color={isDark ? '#FFFFFF' : '#111827'}
              style={{ flex: 1, textAlign: isRTL ? 'right' : 'left', fontSize: 14 }}
            >
              {selectedCategoryName}
            </AppText>
            <Ionicons
              name="caret-down"
              size={13}
              color={isDark ? '#E5E7EB' : '#111827'}
            />
          </TouchableOpacity>
        </View>

        {/* Section 2: Job Title */}
        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              borderColor: isDark ? '#374151' : '#E5E7EB',
            },
          ]}
        >
          <AppText
            variant="bodyMedium"
            weight="bold"
            color={isDark ? '#F9FAFB' : '#111827'}
            style={{ textAlign: isRTL ? 'right' : 'left', marginBottom: 4 }}
          >
            {isUrdu ? 'جاب کا عنوان' : 'Job Title'}
          </AppText>
          <AppText
            variant="caption"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={{ textAlign: isRTL ? 'right' : 'left', marginBottom: 10 }}
          >
            {isUrdu ? 'کام کا نام درج کریں' : 'Brief title of the work'}
          </AppText>

          <TextInput
            value={title}
            onChangeText={setTitle}
            maxLength={80}
            placeholder={
              isUrdu
                ? 'مثلاً: اے سی کولنگ کا مسئلہ اور گیس ریفل'
                : 'e.g., AC cooling low & gas refill required'
            }
            placeholderTextColor={isDark ? '#6B7280' : '#9CA3AF'}
            style={[
              styles.inputField,
              {
                backgroundColor: isDark ? '#374151' : '#F9FAFB',
                borderColor: isDark ? '#4B5563' : '#D1D5DB',
                color: isDark ? '#FFFFFF' : '#111827',
                textAlign: isRTL ? 'right' : 'left',
                fontFamily: fontFamilies.regular,
              },
            ]}
          />
        </View>

        {/* Section 3: Job Description */}
        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              borderColor: isDark ? '#374151' : '#E5E7EB',
            },
          ]}
        >
          <AppText
            variant="bodyMedium"
            weight="bold"
            color={isDark ? '#F9FAFB' : '#111827'}
            style={{ textAlign: isRTL ? 'right' : 'left', marginBottom: 4 }}
          >
            {isUrdu ? 'کام کی تفصیل' : 'Job Description'}
          </AppText>
          <AppText
            variant="caption"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={{ textAlign: isRTL ? 'right' : 'left', marginBottom: 10 }}
          >
            {isUrdu ? 'مسئلے یا خرابی کی مکمل تفصیل درج کریں' : 'Describe the issue or requirements'}
          </AppText>

          <TextInput
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            maxLength={500}
            textAlignVertical="top"
            placeholder={
              isUrdu
                ? 'مسئلے کی تفصیل، خرابی کا وقت، کیا سامان درکار ہے وغیرہ...'
                : 'Describe the issue clearly, required parts, timing...'
            }
            placeholderTextColor={isDark ? '#6B7280' : '#9CA3AF'}
            style={[
              styles.textAreaField,
              {
                backgroundColor: isDark ? '#374151' : '#F9FAFB',
                borderColor: isDark ? '#4B5563' : '#D1D5DB',
                color: isDark ? '#FFFFFF' : '#111827',
                textAlign: isRTL ? 'right' : 'left',
                fontFamily: fontFamilies.regular,
              },
            ]}
          />
          <AppText
            variant="caption"
            color={isDark ? '#6B7280' : '#9CA3AF'}
            style={{ alignSelf: isRTL ? 'flex-start' : 'flex-end', marginTop: 4, fontSize: 11 }}
          >
            {description.length} / 500
          </AppText>
        </View>

        {/* Section 4: Images & Video (Stacked Vertically with Beautiful Icons) */}
        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              borderColor: isDark ? '#374151' : '#E5E7EB',
            },
          ]}
        >
          <View style={[styles.headingWithBadgeRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <AppText
              variant="bodyMedium"
              weight="bold"
              color={isDark ? '#F9FAFB' : '#111827'}
            >
              {isUrdu ? 'تصاویر یا ویڈیو' : 'Photos / Video'}
            </AppText>
            <View style={styles.optionalPill}>
              <AppText variant="caption" weight="bold" color="#059669" style={{ fontSize: 10.5 }}>
                {isUrdu ? 'اختیاری' : 'Optional'}
              </AppText>
            </View>
          </View>

          <AppText
            variant="caption"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={{ textAlign: isRTL ? 'right' : 'left', marginTop: 4, marginBottom: 12 }}
          >
            {isUrdu
              ? 'تصویر یا ویڈیو منسلک کرنے سے کاریگر کو آسانی ہوتی ہے'
              : 'Add photo or video clip for clearer assessment'}
          </AppText>

          {/* Stacked Vertical Media Buttons (Upper: Photo, Lower: Video) */}
          <View style={styles.mediaButtonsVerticalCol}>
            {/* Upper Button: Photo with red camera icon */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => handleAddMedia('image')}
              style={[
                styles.mediaCardBtn,
                {
                  backgroundColor: isDark ? '#374151' : '#FFFFFF',
                  borderColor: isDark ? '#4B5563' : '#E5E7EB',
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                },
              ]}
            >
              <View style={[styles.mediaIconCircle, { backgroundColor: isDark ? 'rgba(220, 38, 38, 0.18)' : '#FEE2E2' }]}>
                <Image
                  source={require('../../../assets/icons/postjob-camera.png')}
                  style={{ width: 24, height: 24, tintColor: '#DC2626' }}
                  resizeMode="contain"
                />
              </View>

              <View style={[styles.mediaBtnTextWrap, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
                <AppText
                  variant="bodyMedium"
                  weight="bold"
                  color={isDark ? '#FFFFFF' : '#111827'}
                >
                  {isUrdu ? 'تصویر شامل کریں' : 'Add Photo'}
                </AppText>
                <AppText
                  variant="caption"
                  color={isDark ? '#9CA3AF' : '#6B7280'}
                  style={{ marginTop: 2, fontSize: 11.5 }}
                >
                  {isUrdu ? 'گیلری یا کیمرہ سے تصاویر لگائیں' : 'Take or upload photos of the issue'}
                </AppText>
              </View>

              <View style={[styles.addPillBadge, { backgroundColor: isDark ? '#1F2937' : '#FEE2E2' }]}>
                <Ionicons name="add" size={18} color="#DC2626" />
              </View>
            </TouchableOpacity>

            {/* Lower Button: Video with red video-camera icon */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => handleAddMedia('video')}
              style={[
                styles.mediaCardBtn,
                {
                  backgroundColor: isDark ? '#374151' : '#FFFFFF',
                  borderColor: isDark ? '#4B5563' : '#E5E7EB',
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                  marginTop: 10,
                },
              ]}
            >
              <View style={[styles.mediaIconCircle, { backgroundColor: isDark ? 'rgba(220, 38, 38, 0.18)' : '#FEE2E2' }]}>
                <Image
                  source={require('../../../assets/icons/postjob-video.png')}
                  style={{ width: 24, height: 24, tintColor: '#DC2626' }}
                  resizeMode="contain"
                />
              </View>

              <View style={[styles.mediaBtnTextWrap, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
                <AppText
                  variant="bodyMedium"
                  weight="bold"
                  color={isDark ? '#FFFFFF' : '#111827'}
                >
                  {isUrdu ? 'ویڈیو شامل کریں' : 'Add Video Clip'}
                </AppText>
                <AppText
                  variant="caption"
                  color={isDark ? '#9CA3AF' : '#6B7280'}
                  style={{ marginTop: 2, fontSize: 11.5 }}
                >
                  {isUrdu ? 'مسئلے یا خرابی کی مختصر ویڈیو ریکارڈ کریں' : 'Record or upload a short video clip'}
                </AppText>
              </View>

              <View style={[styles.addPillBadge, { backgroundColor: isDark ? '#1F2937' : '#FEE2E2' }]}>
                <Ionicons name="add" size={18} color="#DC2626" />
              </View>
            </TouchableOpacity>
          </View>

          {/* Previews Strip */}
          {mediaList.length > 0 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={[styles.mediaListWrap, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}
            >
              {mediaList.map((item, index) => (
                <View key={`media_${index}`} style={styles.mediaThumbnailWrap}>
                  <Image source={{ uri: item.uri }} style={styles.mediaThumbnail} />
                  {item.type === 'video' && (
                    <View style={styles.videoBadge}>
                      <AppText variant="caption" weight="bold" color="#FFFFFF" style={{ fontSize: 9 }}>
                        VIDEO
                      </AppText>
                    </View>
                  )}
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => handleRemoveMedia(index)}
                    style={styles.mediaRemoveBtn}
                  >
                    <AppText variant="caption" weight="bold" color="#FFFFFF" style={{ fontSize: 11 }}>
                      ✕
                    </AppText>
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          )}
        </View>

        {/* Section 5: Live Location (Automated GPS only) */}
        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              borderColor: isDark ? '#374151' : '#E5E7EB',
            },
          ]}
        >
          <AppText
            variant="bodyMedium"
            weight="bold"
            color={isDark ? '#F9FAFB' : '#111827'}
            style={{ textAlign: isRTL ? 'right' : 'left', marginBottom: 4 }}
          >
            {isUrdu ? 'لائیو لوکیشن' : 'Live Location'}
          </AppText>
          <AppText
            variant="caption"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={{ textAlign: isRTL ? 'right' : 'left', marginBottom: 12 }}
          >
            {isUrdu
              ? 'کاریگر کی آمد کے لیے آپ کی لائیو لوکیشن خودکار منسلک ہے'
              : 'Your live GPS location is automatically attached'}
          </AppText>

          {/* Live Location Status Box */}
          <View
            style={[
              styles.liveLocationCard,
              {
                backgroundColor: isDark ? '#374151' : '#F0FDF4',
                borderColor: isDark ? '#4B5563' : '#BBF7D0',
              },
            ]}
          >
            <View style={[styles.liveStatusRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
              <View style={styles.livePulseDot} />
              <AppText
                variant="caption"
                weight="bold"
                color="#059669"
                style={{ fontSize: 12 }}
              >
                {isUrdu ? 'لائیو جی پی ایس لوکیشن فعال ہے' : 'Live GPS Connected'}
              </AppText>
            </View>

            <AppText
              variant="bodySmall"
              weight="medium"
              color={isDark ? '#FFFFFF' : '#111827'}
              style={{ marginTop: 6, textAlign: isRTL ? 'right' : 'left', fontSize: 13 }}
            >
              {liveLocationText}
            </AppText>

            <TouchableOpacity
              activeOpacity={0.75}
              onPress={handleRefreshLiveLocation}
              style={[
                styles.refreshLocationBtn,
                {
                  backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                  borderColor: isDark ? '#4B5563' : '#E5E7EB',
                },
              ]}
            >
              <AppText
                variant="caption"
                weight="bold"
                color="#DC2626"
                style={{ fontSize: 11.5 }}
              >
                {isUrdu ? 'لوکیشن ریفریش کریں' : 'Refresh Live Location'}
              </AppText>
            </TouchableOpacity>
          </View>
        </View>

        {/* Section 6: When is this needed */}
        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              borderColor: isDark ? '#374151' : '#E5E7EB',
            },
          ]}
        >
          <AppText
            variant="bodyMedium"
            weight="bold"
            color={isDark ? '#F9FAFB' : '#111827'}
            style={{ textAlign: isRTL ? 'right' : 'left', marginBottom: 4 }}
          >
            {isUrdu ? 'کام کب درکار ہے؟' : 'When is this needed?'}
          </AppText>
          <AppText
            variant="caption"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={{ textAlign: isRTL ? 'right' : 'left', marginBottom: 12 }}
          >
            {isUrdu ? 'ضرورت کے مطابق وقت کا انتخاب کریں' : 'Select preferred timeframe'}
          </AppText>

          <View style={styles.urgencyPillsRow}>
            {[
              { id: 'immediate', titleUr: 'فوری ضرورت (2 گھنٹے میں)', titleEn: 'Emergency (2 Hours)' },
              { id: 'today', titleUr: 'آج ہی', titleEn: 'Today' },
              { id: 'flexible', titleUr: 'شیڈول کریں (1 ہفتہ)', titleEn: 'Schedule (1 Week)' },
            ].map((u) => {
              const isSelected = urgency === u.id;
              return (
                <TouchableOpacity
                  key={u.id}
                  activeOpacity={0.8}
                  onPress={() => setUrgency(u.id as any)}
                  style={[
                    styles.urgencyPill,
                    {
                      backgroundColor: isSelected
                        ? '#DC2626'
                        : isDark ? '#374151' : '#F3F4F6',
                      borderColor: isSelected ? '#DC2626' : isDark ? '#4B5563' : '#E5E7EB',
                    },
                  ]}
                >
                  <AppText
                    variant="caption"
                    weight={isSelected ? 'bold' : 'medium'}
                    color={isSelected ? '#FFFFFF' : isDark ? '#E5E7EB' : '#374151'}
                    style={{ fontSize: 12 }}
                  >
                    {isUrdu ? u.titleUr : u.titleEn}
                  </AppText>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Custom 1-Week Schedule Picker (Day, Date, Month) */}
          {urgency === 'flexible' && (
            <View style={styles.schedulePickerContainer}>
              <View style={[styles.scheduleSubHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                <AppText
                  variant="bodySmall"
                  weight="bold"
                  color={isDark ? '#FFFFFF' : '#111827'}
                >
                  {isUrdu ? 'مطلوبہ دن اور تاریخ منتخب کریں' : 'Select Preferred Day & Date'}
                </AppText>
                <View
                  style={[
                    styles.oneWeekBadge,
                    { backgroundColor: isDark ? 'rgba(220, 38, 38, 0.2)' : '#FEE2E2' },
                  ]}
                >
                  <AppText variant="caption" weight="bold" color="#DC2626" style={{ fontSize: 11 }}>
                    {isUrdu ? 'صرف اگلے 7 دن' : 'Next 7 Days'}
                  </AppText>
                </View>
              </View>

              {/* 7 Days Horizontal Scroll Strip (Custom Cards) */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.dateCardsRow}
              >
                {weekScheduleOptions.map((opt) => {
                  const isSelectedDate = selectedScheduleIndex === opt.index;
                  return (
                    <TouchableOpacity
                      key={`schedule_day_${opt.index}`}
                      activeOpacity={0.75}
                      onPress={() => setSelectedScheduleIndex(opt.index)}
                      style={[
                        styles.dateCard,
                        {
                          backgroundColor: isSelectedDate
                            ? '#DC2626'
                            : isDark ? '#374151' : '#F9FAFB',
                          borderColor: isSelectedDate
                            ? '#DC2626'
                            : isDark ? '#4B5563' : '#E5E7EB',
                        },
                      ]}
                    >
                      {/* Day Name (اتوار / Sun) */}
                      <AppText
                        variant="caption"
                        weight="bold"
                        color={isSelectedDate ? '#FFFFFF' : isDark ? '#9CA3AF' : '#6B7280'}
                        style={{ fontSize: 11 }}
                        align="center"
                      >
                        {isUrdu ? opt.dayNameUr : opt.dayNameEn}
                      </AppText>

                      {/* Date Number (25) */}
                      <AppText
                        variant="h3"
                        weight="bold"
                        color={isSelectedDate ? '#FFFFFF' : isDark ? '#F3F4F6' : '#111827'}
                        style={{ marginVertical: 3, fontSize: 18 }}
                        align="center"
                      >
                        {opt.dateNumber}
                      </AppText>

                      {/* Month Name (اکتوبر / Oct) */}
                      <AppText
                        variant="caption"
                        weight="semiBold"
                        color={isSelectedDate ? 'rgba(255,255,255,0.92)' : isDark ? '#9CA3AF' : '#6B7280'}
                        style={{ fontSize: 11 }}
                        align="center"
                      >
                        {isUrdu ? opt.monthNameUr : opt.monthNameEn}
                      </AppText>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              {/* Selected Schedule Banner */}
              <View
                style={[
                  styles.selectedDateBanner,
                  {
                    backgroundColor: isDark ? 'rgba(220, 38, 38, 0.15)' : '#FEE2E2',
                    borderColor: isDark ? '#7F1D1D' : '#FCA5A5',
                  },
                ]}
              >
                <AppText
                  variant="caption"
                  weight="bold"
                  color="#DC2626"
                  align="center"
                >
                  {isUrdu
                    ? `منتخب تاریخ: ${weekScheduleOptions[selectedScheduleIndex]?.formattedUr}`
                    : `Selected Date: ${weekScheduleOptions[selectedScheduleIndex]?.formattedEn}`}
                </AppText>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Sticky Bottom Post Button */}
      <View
        style={[
          styles.bottomBar,
          {
            paddingBottom: Math.max(insets.bottom, 12),
            paddingHorizontal: horizontalPadding,
            backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
            borderTopColor: isDark ? '#374151' : '#E5E7EB',
          },
        ]}
      >
        <Button
          title={isUrdu ? 'جاب پوسٹ کریں' : 'Post Job Now'}
          onPress={handleSubmitJob}
          loading={isSubmitting}
          fullWidth
        />
      </View>

      {/* Custom Category Picker Modal (Left-aligned, NO boxes for options, Full Red Cancel Button) */}
      <Modal
        visible={categoryModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setCategoryModalVisible(false)}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setCategoryModalVisible(false)}
          style={styles.modalOverlay}
        >
          <TouchableOpacity
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
            style={[
              styles.mediaActionSheet,
              {
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                borderColor: isDark ? '#374151' : '#E5E7EB',
              },
            ]}
          >
            {/* Header (Left-aligned) */}
            <View style={[styles.sheetHeader, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
              <AppText
                variant="bodyLarge"
                weight="bold"
                color={isDark ? '#FFFFFF' : '#111827'}
                style={{ textAlign: isRTL ? 'right' : 'left' }}
              >
                {isUrdu ? 'کیٹیگری منتخب کریں' : 'Select Category'}
              </AppText>
              <AppText
                variant="caption"
                color={isDark ? '#9CA3AF' : '#6B7280'}
                style={{ marginTop: 4, textAlign: isRTL ? 'right' : 'left' }}
              >
                {isUrdu ? 'مطلوبہ کاریگر کی کیٹیگری پر ٹیپ کریں' : 'Choose required service category'}
              </AppText>
            </View>

            {/* Category Options List (Left-aligned, NO boxes, clean rows with subtle divider) */}
            <ScrollView
              style={{ maxHeight: 290 }}
              showsVerticalScrollIndicator={false}
            >
              {categories.map((cat, index) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    activeOpacity={0.7}
                    onPress={() => handleSelectCategory(cat.id)}
                    style={[
                      styles.sheetOptionRow,
                      {
                        borderBottomColor:
                          index === categories.length - 1
                            ? 'transparent'
                            : isDark
                            ? '#374151'
                            : '#F3F4F6',
                      },
                    ]}
                  >
                    <View style={[styles.categoryRowContent, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                      <AppText
                        variant="bodyMedium"
                        weight={isSelected ? 'bold' : 'regular'}
                        color={isSelected ? '#DC2626' : isDark ? '#FFFFFF' : '#1F2937'}
                        style={{ flex: 1, textAlign: isRTL ? 'right' : 'left', fontSize: 14.5 }}
                      >
                        {isUrdu ? cat.nameUr : cat.nameEn}
                      </AppText>
                      {isSelected && (
                        <Ionicons name="checkmark-sharp" size={20} color="#DC2626" />
                      )}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Bottom Cancel Bar (Full Red with White Text) */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setCategoryModalVisible(false)}
              style={styles.sheetCancelBtnFullRed}
            >
              <AppText
                variant="bodyMedium"
                weight="bold"
                color="#FFFFFF"
                align="center"
              >
                {isUrdu ? 'کینسل' : 'Cancel'}
              </AppText>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>

      {/* Custom Media Upload Picker Modal (No icons, Left-aligned, NO boxes for options, Full Red Cancel Button) */}
      <Modal
        visible={mediaActionModal.visible}
        transparent
        animationType="fade"
        onRequestClose={() => setMediaActionModal((prev) => ({ ...prev, visible: false }))}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setMediaActionModal((prev) => ({ ...prev, visible: false }))}
          style={styles.modalOverlay}
        >
          <TouchableOpacity
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
            style={[
              styles.mediaActionSheet,
              {
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                borderColor: isDark ? '#374151' : '#E5E7EB',
              },
            ]}
          >
            {/* Header (Left-aligned) */}
            <View style={[styles.sheetHeader, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
              <AppText
                variant="bodyLarge"
                weight="bold"
                color={isDark ? '#FFFFFF' : '#111827'}
                style={{ textAlign: isRTL ? 'right' : 'left' }}
              >
                {mediaActionModal.type === 'image'
                  ? (isUrdu ? 'تصویر کہاں سے شامل کرنی ہے؟' : 'Select Photo Source')
                  : (isUrdu ? 'ویڈیو کہاں سے شامل کرنی ہے؟' : 'Select Video Source')}
              </AppText>
              <AppText
                variant="caption"
                color={isDark ? '#9CA3AF' : '#6B7280'}
                style={{ marginTop: 4, textAlign: isRTL ? 'right' : 'left' }}
              >
                {isUrdu ? 'براہ کرم ذریعہ منتخب کریں' : 'Choose an upload source'}
              </AppText>
            </View>

            {/* Option 1: Gallery (NO box, clean row, Left Aligned) */}
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                const targetType = mediaActionModal.type;
                setMediaActionModal((prev) => ({ ...prev, visible: false }));
                setTimeout(() => pickMediaFromGallery(targetType), 200);
              }}
              style={[
                styles.sheetOptionRow,
                {
                  borderBottomColor: isDark ? '#374151' : '#F3F4F6',
                },
              ]}
            >
              <AppText
                variant="bodyMedium"
                weight="semiBold"
                color={isDark ? '#FFFFFF' : '#1F2937'}
                style={{ textAlign: isRTL ? 'right' : 'left', fontSize: 14.5 }}
              >
                {mediaActionModal.type === 'image'
                  ? (isUrdu ? 'گیلری سے تصویر منتخب کریں' : 'Choose Photo from Gallery')
                  : (isUrdu ? 'گیلری سے ویڈیو منتخب کریں' : 'Choose Video from Gallery')}
              </AppText>
            </TouchableOpacity>

            {/* Option 2: Camera (NO box, clean row, Left Aligned) */}
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                const targetType = mediaActionModal.type;
                setMediaActionModal((prev) => ({ ...prev, visible: false }));
                setTimeout(() => captureMediaFromCamera(targetType), 200);
              }}
              style={styles.sheetOptionRow}
            >
              <AppText
                variant="bodyMedium"
                weight="semiBold"
                color={isDark ? '#FFFFFF' : '#1F2937'}
                style={{ textAlign: isRTL ? 'right' : 'left', fontSize: 14.5 }}
              >
                {mediaActionModal.type === 'image'
                  ? (isUrdu ? 'کیمرہ سے نئی تصویر بنائیں' : 'Take Photo with Camera')
                  : (isUrdu ? 'کیمرہ سے نئی ویڈیو بنائیں' : 'Record Video with Camera')}
              </AppText>
            </TouchableOpacity>

            {/* Bottom Bar: Cancel Button (Full Red with White Text) */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setMediaActionModal((prev) => ({ ...prev, visible: false }))}
              style={styles.sheetCancelBtnFullRed}
            >
              <AppText
                variant="bodyMedium"
                weight="bold"
                color="#FFFFFF"
                align="center"
              >
                {isUrdu ? 'کینسل' : 'Cancel'}
              </AppText>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>

      {/* Success Confirmation Modal */}
      <Modal
        visible={successModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setSuccessModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: isDark ? '#1F2937' : '#FFFFFF' }]}>
            <AppText
              variant="h3"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              align="center"
            >
              {isUrdu ? 'جاب کامیابی سے پوسٹ ہو گئی' : 'Job Posted Successfully'}
            </AppText>

            <AppText
              variant="bodySmall"
              color={isDark ? '#D1D5DB' : '#4B5563'}
              align="center"
              style={{ marginTop: 8, lineHeight: 20 }}
            >
              {isUrdu
                ? `حوالہ نمبر #${createdJob?.id || 'SZ-1029'}۔ قریبی تصدیق شدہ کاریگرز کو آپ کی جاب موصول ہو گئی ہے۔`
                : `Reference #${createdJob?.id || 'SZ-1029'}. Verified service providers in your area have been notified.`}
            </AppText>

            <View
              style={[
                styles.modalSummaryBox,
                {
                  backgroundColor: isDark ? '#374151' : '#F9FAFB',
                  borderColor: isDark ? '#4B5563' : '#E5E7EB',
                },
              ]}
            >
              <View style={[styles.summaryRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                <AppText variant="caption" color={isDark ? '#9CA3AF' : '#6B7280'}>
                  {isUrdu ? 'کیٹیگری:' : 'Category:'}
                </AppText>
                <AppText variant="caption" weight="bold" color={isDark ? '#FFFFFF' : '#111827'}>
                  {createdJob?.categoryName}
                </AppText>
              </View>

              <View style={[styles.summaryRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                <AppText variant="caption" color={isDark ? '#9CA3AF' : '#6B7280'}>
                  {isUrdu ? 'عنوان:' : 'Title:'}
                </AppText>
                <AppText
                  variant="caption"
                  weight="bold"
                  color={isDark ? '#FFFFFF' : '#111827'}
                  numberOfLines={1}
                  style={{ maxWidth: '65%' }}
                >
                  {createdJob?.title}
                </AppText>
              </View>

              <View style={[styles.summaryRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                <AppText variant="caption" color={isDark ? '#9CA3AF' : '#6B7280'}>
                  {isUrdu ? 'لوکیشن:' : 'Location:'}
                </AppText>
                <AppText
                  variant="caption"
                  weight="bold"
                  color={isDark ? '#FFFFFF' : '#111827'}
                  numberOfLines={1}
                  style={{ maxWidth: '65%' }}
                >
                  {createdJob?.address}
                </AppText>
              </View>

              <View style={[styles.summaryRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                <AppText variant="caption" color={isDark ? '#9CA3AF' : '#6B7280'}>
                  {isUrdu ? 'وقت / شیڈول:' : 'Schedule:'}
                </AppText>
                <AppText
                  variant="caption"
                  weight="bold"
                  color="#DC2626"
                  numberOfLines={1}
                  style={{ maxWidth: '65%' }}
                >
                  {createdJob?.scheduledDate}
                </AppText>
              </View>
            </View>

            <Button
              title={isUrdu ? 'ڈیش بورڈ پر واپس جائیں' : 'Return to Dashboard'}
              onPress={() => {
                setSuccessModalVisible(false);
                if (createdJob && onSuccessPost) {
                  onSuccessPost(createdJob);
                } else {
                  onBack();
                }
              }}
              fullWidth
              style={{ marginTop: 16 }}
            />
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
  backButton: {
    paddingVertical: 6,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleWrap: {
    flex: 1,
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 14,
  },
  sectionCard: {
    borderRadius: 8,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 2,
    elevation: 1,
  },
  dropdownBox: {
    height: 48,
    borderRadius: 6,
    borderWidth: 1,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownOptionsContainer: {
    borderRadius: 6,
    borderWidth: 1,
    marginTop: 8,
    overflow: 'hidden',
  },
  dropdownOptionItem: {
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  inputField: {
    height: 46,
    borderRadius: 6,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 14,
    fontFamily: fontFamilies.regular,
  },
  textAreaField: {
    height: 90,
    borderRadius: 6,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingTop: 10,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fontFamilies.regular,
  },
  headingWithBadgeRow: {
    alignItems: 'center',
    gap: 8,
  },
  optionalPill: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  mediaButtonsVerticalCol: {
    gap: 10,
  },
  mediaCardBtn: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 3,
    elevation: 1,
  },
  mediaIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaBtnTextWrap: {
    flex: 1,
    marginHorizontal: 12,
  },
  addPillBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaListWrap: {
    marginTop: 14,
    gap: 10,
  },
  mediaThumbnailWrap: {
    width: 72,
    height: 72,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  mediaThumbnail: {
    width: '100%',
    height: '100%',
  },
  videoBadge: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  mediaRemoveBtn: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveLocationCard: {
    borderRadius: 6,
    borderWidth: 1,
    padding: 12,
  },
  liveStatusRow: {
    alignItems: 'center',
    gap: 6,
  },
  livePulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
  },
  refreshLocationBtn: {
    marginTop: 10,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  urgencyPillsRow: {
    gap: 8,
  },
  urgencyPill: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  schedulePickerContainer: {
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E5E7EB',
  },
  scheduleSubHeader: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  oneWeekBadge: {
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  dateCardsRow: {
    gap: 10,
    paddingVertical: 4,
    paddingHorizontal: 2,
  },
  dateCard: {
    width: 76,
    minHeight: 88,
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  selectedDateBanner: {
    marginTop: 12,
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  customTimeSection: {
    marginTop: 14,
  },
  timeHeaderRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  timeDisplayPill: {
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  timePillsRow: {
    gap: 8,
    paddingVertical: 2,
  },
  hourPill: {
    width: 42,
    height: 38,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  minAndPeriodRow: {
    marginTop: 12,
    alignItems: 'flex-start',
  },
  minButtonsWrap: {
    gap: 6,
  },
  minutePill: {
    flex: 1,
    height: 38,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  periodToggleWrap: {
    gap: 6,
  },
  periodBtn: {
    width: 44,
    height: 38,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  modalSummaryBox: {
    width: '100%',
    borderRadius: 10,
    borderWidth: 1,
    padding: 12,
    marginTop: 14,
    gap: 8,
  },
  summaryRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mediaActionSheet: {
    width: '100%',
    maxWidth: 380,
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },
  sheetHeader: {
    marginBottom: 14,
  },
  sheetOptionRow: {
    width: '100%',
    paddingVertical: 14,
    paddingHorizontal: 4,
    borderBottomWidth: StyleSheet.hairlineWidth,
    justifyContent: 'center',
  },
  categoryRowContent: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectedDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#DC2626',
  },
  sheetCancelBtnFullRed: {
    width: '100%',
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
});

export default PostJobScreen;
