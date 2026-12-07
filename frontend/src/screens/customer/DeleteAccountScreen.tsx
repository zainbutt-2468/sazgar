import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';
import { useToast } from '../../components/ui/Toast';
import { Loader } from '../../components/ui/Loader';

export interface DeleteAccountScreenProps {
  onBack: () => void;
  onSuccessDelete: () => void;
}

export const DeleteAccountScreen: React.FC<DeleteAccountScreenProps> = ({
  onBack,
  onSuccessDelete,
}) => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const { showToast } = useToast();

  const isUrdu = language === 'ur';

  // 10-second countdown timer state (runs strictly in the button)
  const [secondsLeft, setSecondsLeft] = useState<number>(10);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  useEffect(() => {
    // 10s Timer interval
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const isButtonEnabled = secondsLeft === 0 && !isDeleting;

  const handleDelete = () => {
    if (!isButtonEnabled) return;

    setIsDeleting(true);

    // Simulate account deletion process
    setTimeout(() => {
      setIsDeleting(false);
      showToast({
        type: 'info',
        title: isUrdu ? 'اکاؤنٹ مستقل حذف ہو گیا' : 'Account Deleted',
        message: isUrdu
          ? 'آپ کا سازگار اکاؤنٹ اور تمام ریکارڈ سسٹم سے مٹا دیا گیا ہے۔'
          : 'Your account and data have been permanently removed.',
      });
      onSuccessDelete();
    }, 1800);
  };

  const isTablet = width > 550;
  const horizontalPadding = isTablet ? 32 : 20;

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#111827' : '#F9FAFB' }]}>
      {/* Top Header */}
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
        <TouchableOpacity
          activeOpacity={0.65}
          onPress={onBack}
          disabled={isDeleting}
          style={styles.headerBtn}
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
          color="#DC2626"
          numberOfLines={1}
          align="center"
          style={styles.headerTitle}
        >
          {isUrdu ? 'اکاؤنٹ حذف کریں' : 'Delete Account'}
        </AppText>

        <View style={{ width: 38 }} />
      </View>

      {/* Main Content Area */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: horizontalPadding,
          },
        ]}
      >
        {/* Compact Static Warning Badge (NO animation/motion) */}
        <View
          style={[
            styles.warningBadge,
            {
              backgroundColor: isDark ? '#7F1D1D25' : '#FEE2E2',
            },
          ]}
        >
          <Ionicons name="warning" size={38} color="#DC2626" />
        </View>

        {/* Direct Warning Title */}
        <AppText
          variant="h3"
          weight="bold"
          color={isDark ? '#FFFFFF' : '#111827'}
          align="center"
          style={styles.mainTitle}
        >
          {isUrdu ? 'کیا آپ واقعی جانا چاہتے ہیں؟' : 'Are you absolutely sure?'}
        </AppText>

        {/* Clear Serious Warning Message */}
        <AppText
          variant="bodyMedium"
          weight="medium"
          color="#DC2626"
          align="center"
          style={styles.alertText}
        >
          {isUrdu
            ? 'یہ عمل واپس نہیں ہو سکے گا! اکاؤنٹ مستقل طور پر ختم ہو جائے گا۔'
            : 'This action is irreversible! Your account will be lost forever.'}
        </AppText>

        {/* Consequences Box */}
        <View
          style={[
            styles.consequencesBox,
            {
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              borderColor: isDark ? '#374151' : '#FEE2E2',
            },
          ]}
        >
          {/* Item 1 */}
          <View style={[styles.itemRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <Ionicons name="close-circle" size={18} color="#DC2626" style={{ marginTop: 2 }} />
            <AppText
              variant="bodyMedium"
              weight="medium"
              color={isDark ? '#E5E7EB' : '#374151'}
              style={[
                styles.itemText,
                {
                  textAlign: isRTL ? 'right' : 'left',
                  marginLeft: isRTL ? 0 : 8,
                  marginRight: isRTL ? 8 : 0,
                },
              ]}
            >
              {isUrdu
                ? 'آپ کا اکاؤنٹ دوبارہ کبھی بحال نہیں ہو سکے گا۔'
                : 'Your account can never be restored or recovered.'}
            </AppText>
          </View>

          {/* Item 2 */}
          <View style={[styles.itemRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <Ionicons name="close-circle" size={18} color="#DC2626" style={{ marginTop: 2 }} />
            <AppText
              variant="bodyMedium"
              weight="medium"
              color={isDark ? '#E5E7EB' : '#374151'}
              style={[
                styles.itemText,
                {
                  textAlign: isRTL ? 'right' : 'left',
                  marginLeft: isRTL ? 0 : 8,
                  marginRight: isRTL ? 8 : 0,
                },
              ]}
            >
              {isUrdu
                ? 'نام، موبائل نمبر اور ذاتی تفصیلات مٹا دی جائیں گی۔'
                : 'Name, phone number, and profile details will be wiped.'}
            </AppText>
          </View>

          {/* Item 3 */}
          <View style={[styles.itemRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <Ionicons name="close-circle" size={18} color="#DC2626" style={{ marginTop: 2 }} />
            <AppText
              variant="bodyMedium"
              weight="medium"
              color={isDark ? '#E5E7EB' : '#374151'}
              style={[
                styles.itemText,
                {
                  textAlign: isRTL ? 'right' : 'left',
                  marginLeft: isRTL ? 0 : 8,
                  marginRight: isRTL ? 8 : 0,
                },
              ]}
            >
              {isUrdu
                ? 'تمام کسٹمر ریویوز، ریٹنگز اور سروس ریکارڈ ضائع ہو جائے گا۔'
                : 'All reviews, ratings, and past job history will be deleted.'}
            </AppText>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Actions Bar: Placed at the bottom with safe area padding */}
      <View
        style={[
          styles.bottomBar,
          {
            paddingHorizontal: horizontalPadding,
            paddingBottom: Math.max(insets.bottom, 14) + 10,
            backgroundColor: isDark ? '#111827' : '#F9FAFB',
            borderTopColor: isDark ? '#1F2937' : '#E5E7EB',
          },
        ]}
      >
        {/* Delete Button (Timer inside the button only, borderRadius: 8) */}
        <TouchableOpacity
          activeOpacity={0.8}
          disabled={!isButtonEnabled}
          onPress={handleDelete}
          style={[
            styles.deleteBtn,
            {
              backgroundColor: isButtonEnabled ? '#DC2626' : isDark ? '#374151' : '#E5E7EB',
            },
          ]}
        >
          {isDeleting ? (
            <Loader size={20} color="#FFFFFF" />
          ) : (
            <AppText
              variant="bodyLarge"
              weight="bold"
              color={isButtonEnabled ? '#FFFFFF' : isDark ? '#9CA3AF' : '#9CA3AF'}
              align="center"
            >
              {isUrdu
                ? secondsLeft > 0
                  ? `انتظار فرمائیں (${secondsLeft}s)`
                  : 'اکاؤنٹ مستقل حذف کریں'
                : secondsLeft > 0
                ? `Please wait (${secondsLeft}s)`
                : 'Permanently Delete Account'}
            </AppText>
          )}
        </TouchableOpacity>

        {/* Cancel Button (borderRadius: 8) */}
        <TouchableOpacity
          activeOpacity={0.7}
          disabled={isDeleting}
          onPress={onBack}
          style={[
            styles.cancelBtn,
            {
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              borderColor: isDark ? '#374151' : '#D1D5DB',
            },
          ]}
        >
          <AppText
            variant="bodyLarge"
            weight="semiBold"
            color={isDark ? '#E5E7EB' : '#374151'}
            align="center"
          >
            {isUrdu ? 'منسوخ کریں' : 'Cancel'}
          </AppText>
        </TouchableOpacity>
      </View>

      {/* Full-Screen Loading Overlay when Deleting */}
      {isDeleting && (
        <View style={styles.loadingOverlay}>
          <View
            style={[
              styles.loadingCard,
              { backgroundColor: isDark ? '#1F2937' : '#FFFFFF' },
            ]}
          >
            <Loader size={46} color="#DC2626" style={{ marginBottom: 16 }} />
            <AppText
              variant="h3"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              align="center"
            >
              {isUrdu ? 'اکاؤنٹ حذف ہو رہا ہے...' : 'Deleting Account...'}
            </AppText>
            <AppText
              variant="bodyMedium"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              align="center"
              style={{ marginTop: 6 }}
            >
              {isUrdu
                ? 'آپ کا تمام ڈیٹا صاف کیا جا رہا ہے۔'
                : 'Permanently removing your profile & data.'}
            </AppText>
          </View>
        </View>
      )}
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
    paddingTop: 22,
    alignItems: 'center',
  },
  warningBadge: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  mainTitle: {
    fontSize: 20.5,
    lineHeight: 26,
    textAlign: 'center',
    marginBottom: 6,
  },
  alertText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 18,
    paddingHorizontal: 10,
  },
  consequencesBox: {
    width: '100%',
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    gap: 14,
    marginBottom: 20,
  },
  itemRow: {
    alignItems: 'flex-start',
  },
  itemText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  bottomBar: {
    width: '100%',
    paddingTop: 14,
    gap: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  deleteBtn: {
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtn: {
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    zIndex: 999,
  },
  loadingCard: {
    width: '100%',
    maxWidth: 320,
    borderRadius: 8,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
});

export default DeleteAccountScreen;
