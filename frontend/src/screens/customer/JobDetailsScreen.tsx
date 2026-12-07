import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Platform,
  Modal,
  ActivityIndicator,
  KeyboardAvoidingView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { useToast } from '../../components/ui/Toast';
import { AppText } from '../../components/ui/Text';
import { Loader } from '../../components/ui/Loader';
import { JobItem, cancelJobById, completeJobById } from '../../data/jobsData';
import { addUserReview } from '../../data/reviewsData';

export interface JobDetailsScreenProps {
  job: JobItem;
  onBack: () => void;
  onStartChatting?: (chatId: string, job: JobItem) => void;
  onOpenCancelScreen?: (job: JobItem) => void;
  onJobCancelled?: (jobId: string) => void;
  onJobCompleted?: (jobId: string) => void;
}

const PRESET_REVIEW_TAGS = [
  { id: '1', label: 'Excellent & Satisfying', labelUr: 'بہترین اور تسلی بخش کام' },
  { id: '2', label: 'On Time & Punctual', labelUr: 'وقت کا پابند ورکر' },
  { id: '3', label: 'Skilled & Professional', labelUr: 'ماہر اور بااخلاق رویہ' },
  { id: '4', label: 'Fair & Reasonable Price', labelUr: 'مناسب اور منصفانہ اجرت' },
  { id: '5', label: 'Neat & Clean Job', labelUr: 'صاف ستھرا اور معیاری کام' },
  { id: '6', label: 'Highly Recommended', labelUr: 'دوبارہ ضرور خدمت لوں گا' },
];

export const JobDetailsScreen: React.FC<JobDetailsScreenProps> = ({
  job,
  onBack,
  onStartChatting,
  onOpenCancelScreen,
  onJobCancelled,
  onJobCompleted,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const { showToast } = useToast();
  const isUrdu = language === 'ur';

  const [currentJob, setCurrentJob] = useState<JobItem>(job);

  // Modals for Cancellation & Completion / Rating
  const [showCancelModal, setShowCancelModal] = useState<boolean>(false);
  const [showCompleteModal, setShowCompleteModal] = useState<boolean>(false);
  const [isVerifyingWorker, setIsVerifyingWorker] = useState<boolean>(false);

  // Rating & Review state
  const [showRatingModal, setShowRatingModal] = useState<boolean>(false);
  const [selectedRating, setSelectedRating] = useState<number>(5);
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>(['1', '2']);
  const [customComment, setCustomComment] = useState<string>('');
  const [commentInputHeight, setCommentInputHeight] = useState<number>(44);

  useEffect(() => {
    setCurrentJob(job);
  }, [job]);

  const isCompleted = currentJob.status === 'completed';
  const isCancelled = currentJob.status === 'cancelled';
  const isRunning = currentJob.status === 'running';

  const handleConfirmCancel = () => {
    cancelJobById(currentJob.id);
    setCurrentJob((prev) => ({
      ...prev,
      status: 'cancelled',
      statusLabel: 'Cancelled',
      statusLabelUr: 'منسوخ شدہ',
    }));
    setShowCancelModal(false);
    showToast({
      type: 'info',
      title: isUrdu
        ? 'جاب کامیابی سے منسوخ کر دی گئی ہے'
        : 'Job has been cancelled successfully',
    });
    onJobCancelled?.(currentJob.id);
  };

  // Step 1: Send info to worker & verify completion
  const handleRequestWorkerConfirmation = () => {
    setIsVerifyingWorker(true);
    setTimeout(() => {
      setIsVerifyingWorker(false);
      setShowCompleteModal(false);
      setShowRatingModal(true);
    }, 1400);
  };

  // Step 2: Submit Rating & Review and finalize completion
  const handleFinalSubmitRating = () => {
    completeJobById(currentJob.id);

    const selectedTags = PRESET_REVIEW_TAGS.filter((t) =>
      selectedTagIds.includes(t.id)
    );
    addUserReview({
      workerId: currentJob.worker.id,
      workerName: currentJob.worker.name,
      workerNameUr: currentJob.worker.nameUr,
      workerSkill: currentJob.worker.skill,
      workerSkillUr: currentJob.worker.skillUr,
      workerAvatar: currentJob.worker.avatar,
      rating: selectedRating,
      date: 'Today',
      dateUr: 'آج',
      serviceTitle: currentJob.title,
      serviceTitleUr: currentJob.titleUr,
      tags: selectedTags.map((t) => t.label),
      tagsUr: selectedTags.map((t) => t.labelUr),
      comment:
        customComment.trim() ||
        (isUrdu
          ? 'بہترین اور تسلی بخش کام، ورکر کا رویہ بہت اچھا تھا۔'
          : 'Great service and very satisfied with the work done.'),
      commentUr:
        customComment.trim() ||
        'بہترین اور تسلی بخش کام، ورکر کا رویہ بہت اچھا تھا۔',
    });

    setCurrentJob((prev) => ({
      ...prev,
      status: 'completed',
      statusLabel: 'Completed',
      statusLabelUr: 'مکمل شدہ',
    }));
    setShowRatingModal(false);
    showToast({
      type: 'success',
      title: isUrdu
        ? 'جاب مکمل ہو گئی اور ریویو جمع ہو گیا!'
        : 'Job completed & review submitted!',
      message: isUrdu
        ? 'ورکر کو 5 اسٹارز اور ریویو کامیابی سے تفویض کر دیا گیا ہے۔'
        : 'Rating and review successfully added to worker profile.',
    });
    onJobCompleted?.(currentJob.id);
  };

  const toggleTagSelection = (tagId: string) => {
    setSelectedTagIds((prev) =>
      prev.includes(tagId) ? prev.filter((id) => id !== tagId) : [...prev, tagId]
    );
  };

  const getRatingFeedbackText = (rating: number): string => {
    switch (rating) {
      case 5:
        return isUrdu ? '5.0 - بہترین اور لاجواب کام!' : '5.0 - Outstanding & Excellent!';
      case 4:
        return isUrdu ? '4.0 - بہت اچھا اور تسلی بخش' : '4.0 - Very Good & Satisfying';
      case 3:
        return isUrdu ? '3.0 - مناسب کام' : '3.0 - Average Work';
      case 2:
        return isUrdu ? '2.0 - کم معیار' : '2.0 - Below Expectations';
      default:
        return isUrdu ? '1.0 - غیر تسلی بخش' : '1.0 - Poor Experience';
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? '#111827' : '#F9FAFB' },
      ]}
    >
      {/* Top Header */}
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
          style={styles.headerBackBtn}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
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
          {isUrdu ? 'جاب کی تفصیلات' : 'Job Details'}
        </AppText>

        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 30 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Status & Timing Banner */}
        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              borderColor: isDark ? '#374151' : '#E5E7EB',
            },
          ]}
        >
          <View
            style={[
              styles.statusTopRow,
              { flexDirection: isRTL ? 'row-reverse' : 'row' },
            ]}
          >
            <View
              style={[
                styles.categoryBadge,
                {
                  backgroundColor: isDark
                    ? 'rgba(220, 38, 38, 0.16)'
                    : '#FEF2F2',
                },
              ]}
            >
              <AppText
                variant="caption"
                weight="bold"
                color={isDark ? '#F87171' : '#DC2626'}
                style={{ fontSize: 12 }}
              >
                {isUrdu ? currentJob.categoryUr : currentJob.category}
              </AppText>
            </View>

            <View
              style={[
                styles.statusPill,
                {
                  backgroundColor: isCancelled
                    ? isDark
                      ? 'rgba(239, 68, 68, 0.16)'
                      : '#FEF2F2'
                    : isCompleted
                    ? isDark
                      ? 'rgba(100, 255, 67, 0.16)'
                      : '#eaffea'
                    : isDark
                    ? 'rgba(245, 158, 11, 0.16)'
                    : '#FEF3C7',
                },
              ]}
            >
              <Ionicons
                name={
                  isCancelled
                    ? 'close-circle'
                    : isCompleted
                    ? 'checkmark-circle'
                    : 'time'
                }
                size={14}
                color={
                  isCancelled
                    ? isDark
                      ? '#F87171'
                      : '#DC2626'
                    : isCompleted
                    ? '#64ff43'
                    : isDark
                    ? '#FBBF24'
                    : '#D97706'
                }
              />
              <AppText
                variant="caption"
                weight="bold"
                color={
                  isCancelled
                    ? isDark
                      ? '#F87171'
                      : '#DC2626'
                    : isCompleted
                    ? isDark
                      ? '#64ff43'
                      : '#15803d'
                    : isDark
                    ? '#FBBF24'
                    : '#B45309'
                }
                style={{ marginLeft: 4 }}
              >
                {isUrdu ? currentJob.statusLabelUr : currentJob.statusLabel}
              </AppText>
            </View>
          </View>

          {/* Job Title */}
          <AppText
            variant="h2"
            weight="bold"
            color={isDark ? '#FFFFFF' : '#111827'}
            style={[
              styles.jobTitle,
              { textAlign: isRTL ? 'right' : 'left' },
            ]}
          >
            {isUrdu ? currentJob.titleUr : currentJob.title}
          </AppText>

          {/* Price & Date Row */}
          <View
            style={[
              styles.priceDateRow,
              {
                borderTopColor: isDark ? '#374151' : '#E5E7EB',
                flexDirection: isRTL ? 'row-reverse' : 'row',
              },
            ]}
          >
            <View
              style={[
                styles.dateMeta,
                { flexDirection: isRTL ? 'row-reverse' : 'row' },
              ]}
            >
              <Ionicons
                name="calendar-outline"
                size={16}
                color={isDark ? '#9CA3AF' : '#6B7280'}
              />
              <AppText
                variant="caption"
                weight="medium"
                color={isDark ? '#9CA3AF' : '#6B7280'}
                style={{
                  marginLeft: isRTL ? 0 : 6,
                  marginRight: isRTL ? 6 : 0,
                }}
              >
                {currentJob.date} • {currentJob.time}
              </AppText>
            </View>

            <AppText
              variant="h3"
              weight="bold"
              color="#DC2626"
              style={{ fontSize: 18 }}
            >
              {currentJob.price}
            </AppText>
          </View>
        </View>

        {/* Assigned Worker Section */}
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
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={[
              styles.sectionSubtitle,
              { textAlign: isRTL ? 'right' : 'left' },
            ]}
          >
            {isUrdu ? 'مقرر کردہ ورکر' : 'Assigned Worker'}
          </AppText>

          <View
            style={[
              styles.workerCardInner,
              { flexDirection: isRTL ? 'row-reverse' : 'row' },
            ]}
          >
            <View style={styles.workerAvatarWrap}>
              <Image
                source={currentJob.worker.avatar}
                style={[
                  styles.workerAvatar,
                  { backgroundColor: isDark ? '#374151' : '#E5E7EB' },
                ]}
              />
              {currentJob.worker.isOnline && (
                <View
                  style={[
                    styles.workerOnlineDot,
                    { borderColor: isDark ? '#1F2937' : '#FFFFFF' },
                  ]}
                />
              )}
            </View>

            <View
              style={[
                styles.workerInfoCol,
                { alignItems: isRTL ? 'flex-end' : 'flex-start' },
              ]}
            >
              <AppText
                variant="bodyLarge"
                weight="bold"
                color={isDark ? '#FFFFFF' : '#111827'}
                numberOfLines={1}
                style={{ fontSize: 16 }}
              >
                {isUrdu ? currentJob.worker.nameUr : currentJob.worker.name}
              </AppText>

              <AppText
                variant="caption"
                weight="medium"
                color="#DC2626"
                style={{ marginTop: 2, fontSize: 13 }}
              >
                {isUrdu ? currentJob.worker.skillUr : currentJob.worker.skill}
              </AppText>

              {/* Rating */}
              <View
                style={[
                  styles.ratingRow,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
              >
                <Ionicons name="star" size={15} color="#FBBF24" />
                <AppText
                  variant="caption"
                  weight="bold"
                  color={isDark ? '#FBBF24' : '#111827'}
                  style={{ marginLeft: 3, marginRight: 6 }}
                >
                  {currentJob.worker.rating.toFixed(1)}
                </AppText>
                <AppText
                  variant="caption"
                  color={isDark ? '#9CA3AF' : '#6B7280'}
                >
                  ({currentJob.worker.reviewsCount}{' '}
                  {isUrdu ? 'جائزے' : 'reviews'})
                </AppText>
              </View>
            </View>
          </View>

          {/* Start Chatting Button (Only for in-progress / running jobs) */}
          {isRunning && onStartChatting && (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => onStartChatting(currentJob.chatId, currentJob)}
              style={[
                styles.chatActionBtn,
                { flexDirection: isRTL ? 'row-reverse' : 'row' },
              ]}
            >
              <Ionicons
                name="chatbubble-ellipses"
                size={18}
                color="#FFFFFF"
              />
              <AppText
                variant="bodyMedium"
                weight="bold"
                color="#FFFFFF"
                style={{
                  marginLeft: isRTL ? 0 : 8,
                  marginRight: isRTL ? 8 : 0,
                  fontSize: 14.5,
                }}
              >
                {isUrdu ? 'چیٹ شروع کریں' : 'Start Chatting'}
              </AppText>
            </TouchableOpacity>
          )}
        </View>

        {/* Description Section */}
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
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={[
              styles.sectionSubtitle,
              { textAlign: isRTL ? 'right' : 'left' },
            ]}
          >
            {isUrdu ? 'کام کی تفصیل' : 'Job Description'}
          </AppText>

          <AppText
            variant="bodyMedium"
            color={isDark ? '#E5E7EB' : '#374151'}
            style={[
              styles.descriptionText,
              { textAlign: isRTL ? 'right' : 'left' },
            ]}
          >
            {isUrdu ? currentJob.descriptionUr : currentJob.description}
          </AppText>
        </View>

        {/* Location Section with PNG location pin */}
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
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={[
              styles.sectionSubtitle,
              { textAlign: isRTL ? 'right' : 'left' },
            ]}
          >
            {isUrdu ? 'مقام اور پتہ' : 'Location & Address'}
          </AppText>

          <View
            style={[
              styles.locationRow,
              { flexDirection: isRTL ? 'row-reverse' : 'row' },
            ]}
          >
            <View
              style={[
                styles.locationIconBox,
                {
                  backgroundColor: isDark
                    ? 'rgba(220, 38, 38, 0.16)'
                    : '#FEF2F2',
                },
              ]}
            >
              <Image
                source={require('../../../assets/icons/city-pin.png')}
                style={{ width: 22, height: 22, tintColor: '#DC2626' }}
                resizeMode="contain"
              />
            </View>

            <View
              style={[
                styles.locationTextCol,
                { alignItems: isRTL ? 'flex-end' : 'flex-start' },
              ]}
            >
              <AppText
                variant="bodyMedium"
                weight="bold"
                color={isDark ? '#FFFFFF' : '#111827'}
                style={{ fontSize: 15 }}
              >
                {isUrdu ? currentJob.cityUr : currentJob.city}
              </AppText>
              <AppText
                variant="bodySmall"
                color={isDark ? '#9CA3AF' : '#6B7280'}
                style={{ marginTop: 2 }}
              >
                {isUrdu ? currentJob.addressUr : currentJob.address}
              </AppText>
            </View>
          </View>
        </View>

        {/* Actions for in-progress jobs: Complete Job (Green) & Cancel Job (Red) */}
        {isRunning && (
          <View style={styles.actionButtonsWrap}>
            {/* Complete Job Button (Black and White) */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setShowCompleteModal(true)}
              style={[
                styles.completeJobBtn,
                {
                  backgroundColor: isDark ? '#FFFFFF' : '#111827',
                  shadowColor: isDark ? '#FFFFFF' : '#000000',
                  borderColor: isDark ? '#E5E7EB' : '#111827',
                },
              ]}
            >
              <AppText
                variant="bodyLarge"
                weight="bold"
                color={isDark ? '#111827' : '#FFFFFF'}
                align="center"
              >
                {isUrdu ? 'جاب مکمل کریں' : 'Complete Job'}
              </AppText>
            </TouchableOpacity>

            {/* Cancel Job Button (Solid Red) */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => {
                if (onOpenCancelScreen) {
                  onOpenCancelScreen(currentJob);
                } else {
                  setShowCancelModal(true);
                }
              }}
              style={styles.cancelJobBtn}
            >
              <AppText
                variant="bodyLarge"
                weight="bold"
                color="#FFFFFF"
                align="center"
              >
                {isUrdu ? 'جاب منسوخ کریں' : 'Cancel Job'}
              </AppText>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* Step 1: Complete Job Confirmation & Send Info to Worker Modal */}
      <Modal
        visible={showCompleteModal}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => {
          if (!isVerifyingWorker) setShowCompleteModal(false);
        }}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => {
              if (!isVerifyingWorker) setShowCompleteModal(false);
            }}
            style={StyleSheet.absoluteFill}
          />

          <View
            style={[
              styles.bottomSheetCard,
              {
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                paddingBottom: Math.max(insets.bottom, 16) + 24,
              },
            ]}
          >
            {/* Green Check Circle */}
            <View
              style={[
                styles.completeIconCircle,
                { backgroundColor: isDark ? 'rgba(100, 255, 67, 0.16)' : '#eaffea' },
              ]}
            >
              <Ionicons name="checkmark-circle" size={34} color="#64ff43" />
            </View>

            {/* Title */}
            <AppText
              variant="h3"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              align="center"
              style={{ fontSize: 19, marginTop: 4 }}
            >
              {isUrdu ? 'کیا کام مکمل ہو چکا ہے؟' : 'Has the job been completed?'}
            </AppText>

            {/* Subtitle */}
            <AppText
              variant="bodyMedium"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              align="center"
              style={{ marginTop: 6, paddingHorizontal: 16, lineHeight: 21 }}
            >
              {isUrdu
                ? 'تصدیق کرنے پر ورکر کو اطلاع جائے گی کہ کام مکمل ہو چکا ہے۔ اس کے بعد آپ ورکر کو ریٹنگ اور ریویو دے سکیں گے۔'
                : 'Confirming will notify the worker that the job is completed. You will then be able to rate the worker.'}
            </AppText>

            {isVerifyingWorker ? (
              <View
                style={[
                  styles.verifyingWrap,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
              >
                <Loader size={26} color="#64ff43" />
                <AppText
                  variant="bodyLarge"
                  weight="bold"
                  color="#64ff43"
                  style={{
                    fontFamily: 'MadaniArabic-Bold',
                    writingDirection: isRTL ? 'rtl' : 'ltr',
                    marginLeft: isRTL ? 0 : 10,
                    marginRight: isRTL ? 10 : 0,
                  }}
                >
                  {isUrdu ? 'ورکر سے تصدیق کی جا رہی ہے' : 'Verifying with worker'}
                </AppText>
              </View>
            ) : (
              <View style={styles.sheetButtonsWrap}>
                {/* Confirm & Send to Worker Button (Black and White) */}
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={handleRequestWorkerConfirmation}
                  style={[
                    styles.sheetCompleteConfirmBtn,
                    {
                      backgroundColor: isDark ? '#FFFFFF' : '#111827',
                      shadowColor: isDark ? '#FFFFFF' : '#000000',
                      borderColor: isDark ? '#E5E7EB' : '#111827',
                    },
                  ]}
                >
                  <AppText
                    variant="bodyLarge"
                    weight="bold"
                    color={isDark ? '#111827' : '#FFFFFF'}
                    align="center"
                    numberOfLines={1}
                  >
                    {isUrdu ? 'ہاں، ورکر سے تصدیق کروائیں' : 'Yes, Confirm with Worker'}
                  </AppText>
                </TouchableOpacity>

                {/* Back / Cancel Button */}
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => setShowCompleteModal(false)}
                  style={[
                    styles.sheetBackBtn,
                    {
                      backgroundColor: isDark ? '#374151' : '#F3F4F6',
                    },
                  ]}
                >
                  <AppText
                    variant="bodyLarge"
                    weight="bold"
                    color={isDark ? '#E5E7EB' : '#4B5563'}
                    align="center"
                  >
                    {isUrdu ? 'واپس جائیں' : 'Go Back'}
                  </AppText>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>

      {/* Step 2: Rate Worker & Write Review Modal */}
      <Modal
        visible={showRatingModal}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setShowRatingModal(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalOverlay}
        >
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => setShowRatingModal(false)}
            style={StyleSheet.absoluteFill}
          />

          <View
            style={[
              styles.ratingBottomSheetCard,
              {
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                paddingBottom: Math.max(insets.bottom, 16) + 16,
              },
            ]}
          >
            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{ alignItems: 'center' }}
            >
              {/* Worker Mini Avatar with Star Badge */}
              <View style={styles.ratingAvatarWrap}>
                <Image
                  source={currentJob.worker.avatar}
                  style={styles.ratingWorkerAvatar}
                />
                <View style={styles.ratingBadgeTick}>
                  <Ionicons name="checkmark-circle" size={18} color="#64ff43" />
                </View>
              </View>

              <AppText
                variant="h3"
                weight="bold"
                color={isDark ? '#FFFFFF' : '#111827'}
                align="center"
                style={{ fontSize: 18, marginTop: 6 }}
              >
                {isUrdu ? currentJob.worker.nameUr : currentJob.worker.name}
              </AppText>

              <AppText
                variant="caption"
                color="#DC2626"
                weight="bold"
                style={{ marginTop: 2 }}
              >
                {isUrdu ? currentJob.worker.skillUr : currentJob.worker.skill}
              </AppText>

              {/* Title */}
              <AppText
                variant="bodyLarge"
                weight="bold"
                color={isDark ? '#FFFFFF' : '#111827'}
                align="center"
                style={{ marginTop: 12 }}
              >
                {isUrdu ? 'ورکر کو ریٹنگ دیں' : 'Rate Your Experience'}
              </AppText>

              {/* 5 Interactive Golden Stars */}
              <View
                style={[
                  styles.ratingStarsRow,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
              >
                {[1, 2, 3, 4, 5].map((starNum) => (
                  <TouchableOpacity
                    key={starNum}
                    activeOpacity={0.7}
                    onPress={() => setSelectedRating(starNum)}
                    style={styles.starTouchBtn}
                  >
                    <Ionicons
                      name={starNum <= selectedRating ? 'star' : 'star-outline'}
                      size={36}
                      color="#FBBF24"
                    />
                  </TouchableOpacity>
                ))}
              </View>

              {/* Rating Description Label */}
              <AppText
                variant="bodySmall"
                weight="bold"
                color={selectedRating >= 4 ? '#64ff43' : '#F59E0B'}
                align="center"
                style={{ marginBottom: 10 }}
              >
                {getRatingFeedbackText(selectedRating)}
              </AppText>

              {/* Pre-written Comments / Tags */}
              <View style={{ width: '100%', marginTop: 4 }}>
                <AppText
                  variant="caption"
                  weight="bold"
                  color={isDark ? '#9CA3AF' : '#6B7280'}
                  style={{ textAlign: isRTL ? 'right' : 'left', marginBottom: 8 }}
                >
                  {isUrdu ? 'ریویو ٹیگز منتخب کریں:' : 'Select Review Tags:'}
                </AppText>

                <View
                  style={[
                    styles.presetTagsWrap,
                    { flexDirection: isRTL ? 'row-reverse' : 'row' },
                  ]}
                >
                  {PRESET_REVIEW_TAGS.map((tag) => {
                    const isSelected = selectedTagIds.includes(tag.id);
                    return (
                      <TouchableOpacity
                        key={tag.id}
                        activeOpacity={0.8}
                        onPress={() => toggleTagSelection(tag.id)}
                        style={[
                          styles.presetTagChip,
                          {
                            backgroundColor: isSelected
                              ? '#64ff43'
                              : isDark
                              ? '#374151'
                              : '#F3F4F6',
                            borderColor: isSelected
                              ? '#64ff43'
                              : isDark
                              ? '#4B5563'
                              : '#E5E7EB',
                          },
                        ]}
                      >
                        <AppText
                          variant="caption"
                          weight={isSelected ? 'bold' : 'medium'}
                          color={
                            isSelected
                              ? '#111827'
                              : isDark
                              ? '#D1D5DB'
                              : '#4B5563'
                          }
                        >
                          {isUrdu ? tag.labelUr : tag.label}
                        </AppText>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              {/* Custom Comment TextInput Box */}
              <View style={{ width: '100%', marginTop: 8 }}>
                <AppText
                  variant="caption"
                  weight="bold"
                  color={isDark ? '#9CA3AF' : '#6B7280'}
                  numberOfLines={1}
                  style={{ textAlign: isRTL ? 'right' : 'left', marginBottom: 6 }}
                >
                  {isUrdu ? 'اپنی رائے لکھیں' : 'Write your comment'}
                </AppText>

                <TextInput
                  value={customComment}
                  onChangeText={setCustomComment}
                  placeholder={
                    isUrdu
                      ? 'اپنی رائے لکھیں...'
                      : 'Write your comment...'
                  }
                  placeholderTextColor={isDark ? '#6B7280' : '#9CA3AF'}
                  multiline={true}
                  scrollEnabled={false}
                  onContentSizeChange={(e) => {
                    const h = Math.max(44, Math.min(140, e.nativeEvent.contentSize.height + 6));
                    setCommentInputHeight(h);
                  }}
                  style={[
                    styles.reviewTextInput,
                    {
                      height: commentInputHeight,
                      backgroundColor: isDark ? '#111827' : '#F9FAFB',
                      borderColor: isDark ? '#374151' : '#E5E7EB',
                      color: isDark ? '#FFFFFF' : '#111827',
                      textAlign: isRTL ? 'right' : 'left',
                      writingDirection: isRTL ? 'rtl' : 'ltr',
                      fontFamily: 'MadaniArabic-Regular',
                    },
                  ]}
                />
              </View>

              {/* Submit Rating Button (Black and White) */}
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={handleFinalSubmitRating}
                style={[
                  styles.sheetSubmitRatingBtn,
                  {
                    backgroundColor: isDark ? '#FFFFFF' : '#111827',
                    shadowColor: isDark ? '#FFFFFF' : '#000000',
                    borderColor: isDark ? '#E5E7EB' : '#111827',
                  },
                ]}
              >
                <AppText
                  variant="bodyLarge"
                  weight="bold"
                  color={isDark ? '#111827' : '#FFFFFF'}
                  align="center"
                >
                  {isUrdu ? 'ریویو جمع کریں' : 'Submit Review'}
                </AppText>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* Cancel Job Confirmation Bottom Sheet Modal */}
      <Modal
        visible={showCancelModal}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setShowCancelModal(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => setShowCancelModal(false)}
            style={StyleSheet.absoluteFill}
          />

          <View
            style={[
              styles.bottomSheetCard,
              {
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                paddingBottom: Math.max(insets.bottom, 16) + 24,
              },
            ]}
          >
            <View
              style={[
                styles.cancelIconCircle,
                { backgroundColor: isDark ? '#7F1D1D30' : '#FEE2E2' },
              ]}
            >
              <Ionicons name="close-circle" size={32} color="#DC2626" />
            </View>

            <AppText
              variant="h3"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              align="center"
              style={{ fontSize: 19, marginTop: 4 }}
            >
              {isUrdu
                ? 'کیا آپ یہ جاب منسوخ کرنا چاہتے ہیں؟'
                : 'Cancel this Job?'}
            </AppText>

            <AppText
              variant="bodyMedium"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              align="center"
              style={{ marginTop: 6, paddingHorizontal: 16, lineHeight: 21 }}
            >
              {isUrdu
                ? 'کیا آپ واقعی اس جاب کو منسوخ کرنا چاہتے ہیں؟ یہ عمل واپس نہیں ہو سکتا اور ورکر کو مطلع کر دیا جائے گا۔'
                : 'Are you sure you want to cancel this job? This action cannot be undone and the assigned worker will be notified.'}
            </AppText>

            <View style={styles.sheetButtonsWrap}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleConfirmCancel}
                style={styles.sheetConfirmBtn}
              >
                <AppText
                  variant="bodyLarge"
                  weight="bold"
                  color="#FFFFFF"
                  align="center"
                  numberOfLines={1}
                >
                  {isUrdu ? 'ہاں، جاب منسوخ کریں' : 'Yes, Cancel Job'}
                </AppText>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => setShowCancelModal(false)}
                style={[
                  styles.sheetBackBtn,
                  {
                    backgroundColor: isDark ? '#374151' : '#F3F4F6',
                  },
                ]}
              >
                <AppText
                  variant="bodyLarge"
                  weight="bold"
                  color={isDark ? '#E5E7EB' : '#4B5563'}
                  align="center"
                >
                  {isUrdu ? 'واپس جائیں' : 'Keep Job'}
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
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerBackBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    gap: 14,
  },
  sectionCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 2,
  },
  statusTopRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  jobTitle: {
    fontSize: 19,
    lineHeight: 26,
    marginBottom: 12,
  },
  priceDateRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 12,
  },
  dateMeta: {
    alignItems: 'center',
  },
  sectionSubtitle: {
    fontSize: 13,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  workerCardInner: {
    alignItems: 'center',
  },
  workerAvatarWrap: {
    position: 'relative',
  },
  workerAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
  },
  workerOnlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#10B981',
    borderWidth: 2,
  },
  workerInfoCol: {
    flex: 1,
    marginHorizontal: 12,
    justifyContent: 'center',
  },
  ratingRow: {
    alignItems: 'center',
    marginTop: 4,
  },
  chatActionBtn: {
    width: '100%',
    height: 44,
    borderRadius: 12,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
  },
  descriptionText: {
    fontSize: 14.5,
    lineHeight: 22,
  },
  locationRow: {
    alignItems: 'center',
  },
  locationIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationTextCol: {
    flex: 1,
    marginHorizontal: 12,
  },
  actionButtonsWrap: {
    width: '100%',
    gap: 10,
    marginTop: 4,
  },
  completeJobBtn: {
    width: '100%',
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  cancelJobBtn: {
    width: '100%',
    height: 48,
    borderRadius: 14,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-end',
  },
  bottomSheetCard: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 10,
  },
  ratingBottomSheetCard: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 18,
    paddingHorizontal: 20,
    maxHeight: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 10,
  },
  cancelIconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  completeIconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  verifyingWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 24,
  },
  sheetButtonsWrap: {
    width: '100%',
    marginTop: 20,
    gap: 10,
  },
  sheetConfirmBtn: {
    width: '100%',
    height: 48,
    borderRadius: 14,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  sheetCompleteConfirmBtn: {
    width: '100%',
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  sheetBackBtn: {
    width: '100%',
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ratingAvatarWrap: {
    position: 'relative',
    marginTop: 4,
  },
  ratingWorkerAvatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
  },
  ratingBadgeTick: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
  },
  ratingStarsRow: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
    gap: 8,
  },
  starTouchBtn: {
    padding: 3,
  },
  presetTagsWrap: {
    flexWrap: 'wrap',
    gap: 8,
  },
  presetTagChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    borderWidth: 1,
  },
  reviewTextInput: {
    width: '100%',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingTop: Platform.OS === 'ios' ? 11 : 9,
    paddingBottom: Platform.OS === 'ios' ? 11 : 9,
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'MadaniArabic-Regular',
    textAlignVertical: 'center',
  },
  sheetSubmitRatingBtn: {
    width: '100%',
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
});

export default JobDetailsScreen;
