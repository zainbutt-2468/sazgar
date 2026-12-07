import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Platform,
  Modal,
  KeyboardAvoidingView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { useToast } from '../../components/ui/Toast';
import { AppText } from '../../components/ui/Text';
import { JobItem, cancelJobById } from '../../data/jobsData';

export interface CancelJobScreenProps {
  job: JobItem;
  onBack: () => void;
  onConfirmCancel: (jobId: string, reason: string) => void;
}

interface ReasonOption {
  id: string;
  label: string;
  labelUr: string;
}

const CANCELLATION_REASONS: ReasonOption[] = [
  {
    id: 'delayed',
    label: 'Worker is late or delayed',
    labelUr: 'ورکر دیر سے آ رہا ہے یا تاخیر ہو گئی ہے',
  },
  {
    id: 'changed_mind',
    label: 'Changed my mind / No longer needed',
    labelUr: 'پلان تبدیل ہو گیا ہے / اب کام کی ضرورت نہیں',
  },
  {
    id: 'price_disagreement',
    label: 'Price or charges disagreement',
    labelUr: 'قیمت یا اجرت پر اتفاق نہیں ہوا',
  },
  {
    id: 'no_response',
    label: 'Worker not responding to calls or messages',
    labelUr: 'ورکر فون یا میسج کا جواب نہیں دے رہا',
  },
  {
    id: 'booked_by_mistake',
    label: 'Booked job by mistake',
    labelUr: 'غلطی سے جاب بک ہو گئی تھی',
  },
  {
    id: 'other',
    label: 'Other reason',
    labelUr: 'دیگر وجہ (نیچے تفصیل لکھیں)',
  },
];

export const CancelJobScreen: React.FC<CancelJobScreenProps> = ({
  job,
  onBack,
  onConfirmCancel,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const { showToast } = useToast();
  const isUrdu = language === 'ur';

  const [selectedReasonId, setSelectedReasonId] = useState<string>('delayed');
  const [customReasonText, setCustomReasonText] = useState<string>('');
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const [isInputFocused, setIsInputFocused] = useState<boolean>(false);

  const getEffectiveReason = (): string => {
    const selected = CANCELLATION_REASONS.find((r) => r.id === selectedReasonId);
    const baseLabel = isUrdu
      ? selected?.labelUr || selectedReasonId
      : selected?.label || selectedReasonId;
    if (customReasonText.trim().length > 0) {
      return `${baseLabel} - ${customReasonText.trim()}`;
    }
    return baseLabel;
  };

  const handlePressSubmit = () => {
    if (!selectedReasonId && customReasonText.trim().length === 0) {
      showToast({
        type: 'warning',
        title: isUrdu ? 'براہ کرم وجہ منتخب کریں' : 'Please select a reason',
      });
      return;
    }
    setShowConfirmModal(true);
  };

  const handleFinalConfirm = () => {
    const finalReason = getEffectiveReason();
    cancelJobById(job.id);
    setShowConfirmModal(false);
    showToast({
      type: 'info',
      title: isUrdu
        ? 'جاب کامیابی سے منسوخ کر دی گئی ہے'
        : 'Job cancelled successfully',
    });
    onConfirmCancel(job.id, finalReason);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View
        style={[
          styles.container,
          { backgroundColor: isDark ? '#111827' : '#F9FAFB' },
        ]}
      >
        {/* Header */}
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
            {isUrdu ? 'جاب منسوخ کریں' : 'Cancel Job'}
          </AppText>

          <View style={{ width: 38 }} />
        </View>

        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: insets.bottom + 40 },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Job Summary Card */}
          <View
            style={[
              styles.jobSummaryCard,
              {
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                borderColor: isDark ? '#374151' : '#E5E7EB',
              },
            ]}
          >
            <View
              style={[
                styles.summaryTopRow,
                { flexDirection: isRTL ? 'row-reverse' : 'row' },
              ]}
            >
              <View
                style={[
                  styles.categoryPill,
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
                  style={{ fontSize: 11.5 }}
                >
                  {isUrdu ? job.categoryUr : job.category}
                </AppText>
              </View>

              <AppText
                variant="bodyLarge"
                weight="bold"
                color="#DC2626"
                style={{ fontSize: 16 }}
              >
                {job.price}
              </AppText>
            </View>

            <AppText
              variant="h3"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              style={[
                styles.summaryJobTitle,
                { textAlign: isRTL ? 'right' : 'left' },
              ]}
              numberOfLines={2}
            >
              {isUrdu ? job.titleUr : job.title}
            </AppText>

            {/* Worker Mini Row */}
            <View
              style={[
                styles.workerMiniRow,
                {
                  borderTopColor: isDark ? '#374151' : '#F3F4F6',
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                },
              ]}
            >
              <Image source={job.worker.avatar} style={styles.workerAvatarMini} />
              <View
                style={[
                  styles.workerColMini,
                  { alignItems: isRTL ? 'flex-end' : 'flex-start' },
                ]}
              >
                <AppText
                  variant="bodyMedium"
                  weight="bold"
                  color={isDark ? '#FFFFFF' : '#111827'}
                  numberOfLines={1}
                >
                  {isUrdu ? job.worker.nameUr : job.worker.name}
                </AppText>
                <AppText
                  variant="caption"
                  weight="medium"
                  color="#DC2626"
                  style={{ marginTop: 1 }}
                >
                  {isUrdu ? job.worker.skillUr : job.worker.skill}
                </AppText>
              </View>
            </View>
          </View>

          {/* Section: Select Cancellation Reason */}
          <View style={styles.sectionHeaderWrap}>
            <AppText
              variant="bodyLarge"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              style={{ textAlign: isRTL ? 'right' : 'left' }}
            >
              {isUrdu
                ? 'منسوخی کی وجہ منتخب کریں:'
                : 'Select Reason for Cancellation:'}
            </AppText>
            <AppText
              variant="caption"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              style={{
                textAlign: isRTL ? 'right' : 'left',
                marginTop: 3,
                marginBottom: 10,
              }}
            >
              {isUrdu
                ? 'براہ کرم کوئی ایک وجہ منتخب کریں تاکہ سروس مزید بہتر بنائی جا سکے۔'
                : 'Please select a reason to help us improve our service.'}
            </AppText>
          </View>

          {/* Reasons Radio List */}
          <View style={styles.reasonsListWrap}>
            {CANCELLATION_REASONS.map((reason) => {
              const isSelected = selectedReasonId === reason.id;
              return (
                <TouchableOpacity
                  key={reason.id}
                  activeOpacity={0.8}
                  onPress={() => setSelectedReasonId(reason.id)}
                  style={[
                    styles.reasonOptionCard,
                    {
                      backgroundColor: isSelected
                        ? '#DC2626'
                        : isDark
                        ? '#1F2937'
                        : '#FFFFFF',
                      borderColor: isSelected
                        ? '#DC2626'
                        : isDark
                        ? '#374151'
                        : '#E5E7EB',
                      flexDirection: isRTL ? 'row-reverse' : 'row',
                    },
                    isSelected && {
                      shadowColor: '#DC2626',
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.25,
                      shadowRadius: 4,
                      elevation: 3,
                    },
                  ]}
                >
                  {/* Radio Icon */}
                  <View
                    style={[
                      styles.radioCircle,
                      {
                        borderColor: isSelected
                          ? '#FFFFFF'
                          : isDark
                          ? '#6B7280'
                          : '#D1D5DB',
                        backgroundColor: isSelected ? '#FFFFFF' : 'transparent',
                      },
                    ]}
                  >
                    {isSelected && <View style={styles.radioInnerDot} />}
                  </View>

                  {/* Reason Text */}
                  <AppText
                    variant="bodyMedium"
                    weight={isSelected ? 'bold' : 'regular'}
                    color={
                      isSelected
                        ? '#FFFFFF'
                        : isDark
                        ? '#E5E7EB'
                        : '#374151'
                    }
                    style={[
                      styles.reasonText,
                      { textAlign: isRTL ? 'right' : 'left' },
                      isRTL
                        ? { marginRight: 12, marginLeft: 0 }
                        : { marginLeft: 12, marginRight: 0 },
                    ]}
                  >
                    {isUrdu ? reason.labelUr : reason.label}
                  </AppText>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Custom Reason Text Input Box */}
          <View style={styles.customReasonSection}>
            <View
              style={[
                styles.customReasonHeaderRow,
                { flexDirection: isRTL ? 'row-reverse' : 'row' },
              ]}
            >
              <AppText
                variant="bodyMedium"
                weight="bold"
                color={isDark ? '#FFFFFF' : '#111827'}
              >
                {isUrdu ? 'اپنی وجہ تحریر کریں' : 'Write Custom Reason'}
              </AppText>
              <AppText variant="caption" color={isDark ? '#9CA3AF' : '#6B7280'}>
                {customReasonText.length}/250
              </AppText>
            </View>

            <View
              style={[
                styles.textInputBox,
                {
                  backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                  borderColor: isInputFocused
                    ? '#DC2626'
                    : isDark
                    ? '#374151'
                    : '#E5E7EB',
                },
              ]}
            >
              <TextInput
                value={customReasonText}
                onChangeText={(text) => setCustomReasonText(text.slice(0, 250))}
                placeholder={
                  isUrdu
                    ? 'یہاں تفصیل سے لکھیں کہ آپ جاب کیوں منسوخ کرنا چاہتے ہیں (اختیاری)...'
                    : 'Write more details about why you want to cancel (optional)...'
                }
                placeholderTextColor={isDark ? '#6B7280' : '#9CA3AF'}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
                style={[
                  styles.textInputStyle,
                  {
                    color: isDark ? '#FFFFFF' : '#111827',
                    textAlign: isRTL ? 'right' : 'left',
                  },
                ]}
              />
            </View>
          </View>

          {/* Warning Banner */}
          <View
            style={[
              styles.warningBanner,
              {
                backgroundColor: isDark ? '#7F1D1D20' : '#FEF2F2',
                borderColor: isDark ? '#7F1D1D40' : '#FECACA',
                flexDirection: isRTL ? 'row-reverse' : 'row',
              },
            ]}
          >
            <Ionicons
              name="alert-circle"
              size={20}
              color="#DC2626"
              style={{
                marginRight: isRTL ? 0 : 8,
                marginLeft: isRTL ? 8 : 0,
                marginTop: 2,
              }}
            />
            <AppText
              variant="caption"
              color={isDark ? '#FCA5A5' : '#B91C1C'}
              style={{
                flex: 1,
                lineHeight: 18,
                textAlign: isRTL ? 'right' : 'left',
              }}
            >
              {isUrdu
                ? 'نوٹ: منسوخی کی تصدیق کے بعد ورکر کو مطلع کر دیا جائے گا اور یہ جاب فوری بند کر دی جائے گی۔'
                : 'Note: Once confirmed, the assigned worker will be notified and this job will be cancelled immediately.'}
            </AppText>
          </View>

          {/* Confirm Cancellation Button (Full Red) */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handlePressSubmit}
            style={styles.confirmCancelBtn}
          >
            <AppText
              variant="bodyLarge"
              weight="bold"
              color="#FFFFFF"
              align="center"
            >
              {isUrdu ? 'منسوخی کی تصدیق کریں' : 'Confirm Cancellation'}
            </AppText>
          </TouchableOpacity>
        </ScrollView>

        {/* Double-Confirmation Bottom Sheet Modal */}
        <Modal
          visible={showConfirmModal}
          transparent
          animationType="fade"
          statusBarTranslucent
          onRequestClose={() => setShowConfirmModal(false)}
        >
          <View style={styles.modalOverlay}>
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => setShowConfirmModal(false)}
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
              {/* Cancel Icon Circle */}
              <View
                style={[
                  styles.cancelIconCircle,
                  { backgroundColor: isDark ? '#7F1D1D30' : '#FEE2E2' },
                ]}
              >
                <Ionicons name="close-circle" size={32} color="#DC2626" />
              </View>

              {/* Title */}
              <AppText
                variant="h3"
                weight="bold"
                color={isDark ? '#FFFFFF' : '#111827'}
                align="center"
                style={{ fontSize: 19, marginTop: 4 }}
              >
                {isUrdu ? 'کیا آپ واقعی منسوخ کرنا چاہتے ہیں؟' : 'Are you sure?'}
              </AppText>

              {/* Subtitle */}
              <AppText
                variant="bodyMedium"
                color={isDark ? '#9CA3AF' : '#6B7280'}
                align="center"
                style={{ marginTop: 6, paddingHorizontal: 16, lineHeight: 21 }}
              >
                {isUrdu
                  ? 'یہ عمل واپس نہیں ہو سکتا اور ورکر کو منسوخی کی اطلاع بھیج دی جائے گی۔'
                  : 'This action cannot be undone and cancellation notice will be sent to the worker.'}
              </AppText>

              {/* Action Buttons */}
              <View style={styles.sheetButtonsWrap}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={handleFinalConfirm}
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
                  onPress={() => setShowConfirmModal(false)}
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
    </KeyboardAvoidingView>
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
    gap: 16,
  },
  jobSummaryCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 2,
  },
  summaryTopRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  categoryPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  summaryJobTitle: {
    fontSize: 16.5,
    lineHeight: 22,
    marginBottom: 10,
  },
  workerMiniRow: {
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 10,
  },
  workerAvatarMini: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E5E7EB',
  },
  workerColMini: {
    flex: 1,
    marginHorizontal: 10,
    justifyContent: 'center',
  },
  sectionHeaderWrap: {
    marginTop: 4,
  },
  reasonsListWrap: {
    gap: 10,
  },
  reasonOptionCard: {
    borderRadius: 14,
    borderWidth: 1.5,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 3,
    elevation: 1,
  },
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInnerDot: {
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: '#DC2626',
  },
  reasonText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  customReasonSection: {
    marginTop: 6,
  },
  customReasonHeaderRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  textInputBox: {
    borderRadius: 14,
    borderWidth: 1.5,
    padding: 12,
    minHeight: 100,
  },
  textInputStyle: {
    fontSize: 14,
    lineHeight: 20,
    minHeight: 80,
    fontFamily: 'MadaniArabic-Regular',
  },
  warningBanner: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    alignItems: 'flex-start',
  },
  confirmCancelBtn: {
    width: '100%',
    height: 50,
    borderRadius: 14,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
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
  cancelIconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  sheetButtonsWrap: {
    width: '100%',
    marginTop: 22,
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
  sheetBackBtn: {
    width: '100%',
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CancelJobScreen;
