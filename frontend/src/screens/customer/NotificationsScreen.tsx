import React, { useState, useMemo } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Modal,
  Image,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { useToast } from '../../components/ui/Toast';
import { AppText } from '../../components/ui/Text';

export type NotificationCategory = 'all' | 'booking' | 'worker' | 'system';

export interface NotificationItem {
  id: string;
  category: 'booking' | 'worker' | 'system';
  titleEn: string;
  titleUr: string;
  messageEn: string;
  messageUr: string;
  timeEn: string;
  timeUr: string;
  isRead: boolean;
}

export interface NotificationsScreenProps {
  onBack: () => void;
  onOpenSettings?: () => void;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    category: 'worker',
    titleEn: 'Muhammad Tariq is on his way',
    titleUr: 'محمد طارق آپ کے پتے پر روانہ ہو چکے ہیں',
    messageEn:
      'Your verified Master Electrician is heading to your address: Gulberg III, Lahore. Expected arrival in 15 mins. Please ensure someone is available at the premises to receive the technician.',
    messageUr:
      'آپ کے تصدیق شدہ الیکٹریشن گلبرگ III لاہور کے پتے کے لیے نکل چکے ہیں۔ متوقع آمد 15 منٹ میں۔ برائے مہربانی اس بات کو یقینی بنائیں کہ گھر پر کوئی موجود ہو۔',
    timeEn: 'Just now',
    timeUr: 'ابھی ابھی',
    isRead: false,
  },
  {
    id: 'n2',
    category: 'booking',
    titleEn: 'Booking Confirmed #SZ-4820',
    titleUr: 'بکنگ کنفرم ہو گئی #SZ-4820',
    messageEn:
      'AC Master Servicing scheduled for today at 3:00 PM. Expert technician assigned with full service guarantee. You can track worker updates live from your dashboard.',
    messageUr:
      'اے سی ماسٹر سروسنگ آج سہ پہر 3:00 بجے طے پا گئی ہے۔ ماہر ٹیکنیشن مکمل سروس گارنٹی کے ساتھ مامور ہے۔ آپ اپنے ڈیش بورڈ سے لائیو معلومات حاصل کر سکتے ہیں۔',
    timeEn: '25m ago',
    timeUr: '25 منٹ پہلے',
    isRead: false,
  },
  {
    id: 'n3',
    category: 'booking',
    titleEn: 'Job Completed & Invoice Ready',
    titleUr: 'کام مکمل اور بل تیار ہے',
    messageEn:
      'Plumber Usman Ali marked job #SZ-4712 as completed. Total bill amount: Rs. 850. Please review the invoice and share your valuable feedback to help us maintain service quality.',
    messageUr:
      'پلمبر عثمان علی نے جاب #SZ-4712 مکمل کر دی ہے۔ کل رقم: 850 روپے۔ برائے مہربانی بل کا جائزہ لیں اور ورکر کی سروس کو ریٹنگ دیں۔',
    timeEn: '2h ago',
    timeUr: '2 گھنٹے پہلے',
    isRead: false,
  },
  {
    id: 'n4',
    category: 'system',
    titleEn: 'NADRA Biometric Verification',
    titleUr: 'نادرا بائیومیٹرک تصدیق مکمل',
    messageEn:
      'All workers assigned to your bookings hold verified NADRA CNIC & criminal record clearance. Always verify Sazgar worker ID badge before allowing entry for your safety.',
    messageUr:
      'آپ کی تمام بکنگز پر صرف نادرا بائیو میٹرک اور پولیس ریکارڈ سے تصدیق شدہ ورکرز بھیجے جاتے ہیں۔ حفاظت کے پیش نظر گھر میں داخلے سے قبل ہمیشہ سازگار ورکر آئی ڈی چیک کریں۔',
    timeEn: 'Yesterday',
    timeUr: 'کل',
    isRead: true,
  },
  {
    id: 'n5',
    category: 'worker',
    titleEn: 'New Quote: Paint Service',
    titleUr: 'پینٹ سروس کے لیے نئی کوٹیشن',
    messageEn:
      'Master Painter Zahid submitted a formal quotation of Rs. 4,500 for 2 rooms. Labor and initial preparation included. Review the quote details and accept when ready.',
    messageUr:
      'ماسٹر پینٹر زاہد نے 2 کمروں کے لیے 4,500 روپے کی پیشکش بھیجی ہے۔ مزدوری اور ابتدائی تیاری شامل ہے۔ ابھی تفصیلات دیکھیں اور بکنگ کی تصدیق کریں۔',
    timeEn: '1 day ago',
    timeUr: '1 دن پہلے',
    isRead: true,
  },
  {
    id: 'n6',
    category: 'system',
    titleEn: 'Welcome to Sazgar Family!',
    titleUr: 'سازگار ایپ میں خوش آمدید!',
    messageEn:
      'Thank you for joining Sazgar. Pakistan’s most reliable platform for verified home, office, and maintenance services with transparent pricing and guarantee.',
    messageUr:
      'سازگار فیملی میں خوش آمدید! گھر اور دفتر کی تمام فنی خدمات کے لیے پاکستان کا سب سے بڑا بااعتماد پلیٹ فارم، شفاف ریٹس اور 100% گارنٹی کے ساتھ۔',
    timeEn: '3 days ago',
    timeUr: '3 دن پہلے',
    isRead: true,
  },
];

export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({
  onBack,
  onOpenSettings,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const { showToast } = useToast();
  const isUrdu = language === 'ur';

  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [selectedCategory, setSelectedCategory] = useState<NotificationCategory>('all');
  const [selectedNotification, setSelectedNotification] = useState<NotificationItem | null>(null);
  const [isClearModalVisible, setIsClearModalVisible] = useState<boolean>(false);

  const unreadCount = useMemo(() => {
    return notifications.filter((n) => !n.isRead).length;
  }, [notifications]);

  const filteredNotifications = useMemo(() => {
    if (selectedCategory === 'all') return notifications;
    return notifications.filter((n) => n.category === selectedCategory);
  }, [notifications, selectedCategory]);

  const handleNotificationPress = (item: NotificationItem) => {
    // Automatically mark as read
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, isRead: true } : n))
    );
    // Open bottom modal sheet with full content
    setSelectedNotification({ ...item, isRead: true });
  };

  const handleConfirmClearAll = () => {
    setNotifications([]);
    setIsClearModalVisible(false);
    showToast({
      type: 'info',
      title: isUrdu ? 'اطلاعات صاف ہو گئیں' : 'Notifications Cleared',
      message: isUrdu ? 'تمام پیغامات صاف کر دیے گئے ہیں' : 'All notifications cleared successfully',
    });
  };

  const categories: { key: NotificationCategory; labelEn: string; labelUr: string }[] = [
    { key: 'all', labelEn: 'All', labelUr: 'تمام' },
    { key: 'booking', labelEn: 'Bookings', labelUr: 'بکنگز' },
    { key: 'worker', labelEn: 'Workers', labelUr: 'ورکرز' },
    { key: 'system', labelEn: 'System', labelUr: 'سسٹم' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#111827' : '#F9FAFB' }]}>
      {/* Header: Back Button, Title + Badge, Clear All Dustbin + Setting Gear */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + (Platform.OS === 'ios' ? 8 : 12),
            backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
            borderBottomColor: isDark ? '#374151' : '#F3F4F6',
          },
        ]}
      >
        <View style={[styles.headerTopRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
          {/* Back Button */}
          <TouchableOpacity
            onPress={onBack}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            style={styles.headerBtn}
          >
            <Ionicons
              name={isRTL ? 'arrow-forward' : 'arrow-back'}
              size={24}
              color={isDark ? '#F9FAFB' : '#111827'}
            />
          </TouchableOpacity>

          {/* Title & Unread Count Badge */}
          <View style={[styles.titleGroup, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <AppText
              variant="h3"
              weight="bold"
              color={isDark ? '#F9FAFB' : '#111827'}
              style={{ fontSize: 20 }}
            >
              {isUrdu ? 'اطلاعات' : 'Notifications'}
            </AppText>
            {unreadCount > 0 && (
              <View style={styles.unreadCountBadge}>
                <AppText variant="caption" weight="bold" color="#FFFFFF" style={{ fontSize: 11 }}>
                  {unreadCount}
                </AppText>
              </View>
            )}
          </View>

          {/* Right Action Icons: Settings Cache Dustbin + Settings Gear */}
          <View style={[styles.headerRightActions, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            {/* Clear All Dustbin Button (Same icon from Settings) */}
            {notifications.length > 0 && (
              <TouchableOpacity
                onPress={() => setIsClearModalVisible(true)}
                style={styles.headerBtn}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Image
                  source={require('../../../assets/icons/cache-trash.png')}
                  style={[
                    styles.dustbinIcon,
                    { tintColor: isDark ? '#FFFFFF' : '#111827' },
                  ]}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            )}

            {/* Custom Project Settings Gear Icon */}
            {onOpenSettings && (
              <TouchableOpacity
                onPress={onOpenSettings}
                style={styles.headerBtn}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Image
                  source={require('../../../assets/icons/setting-gear.png')}
                  style={[
                    styles.settingsGearIcon,
                    { tintColor: isDark ? '#FFFFFF' : '#111827' },
                  ]}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Filter Chips Bar */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[
            styles.filterScroll,
            { flexDirection: isRTL ? 'row-reverse' : 'row' },
          ]}
        >
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.key;
            return (
              <TouchableOpacity
                key={cat.key}
                activeOpacity={0.7}
                onPress={() => setSelectedCategory(cat.key)}
                style={[
                  styles.filterChip,
                  isSelected
                    ? {
                        backgroundColor: '#DC2626',
                        borderColor: '#DC2626',
                      }
                    : {
                        backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                        borderColor: isDark ? '#374151' : '#E5E7EB',
                      },
                ]}
              >
                <AppText
                  variant="caption"
                  weight={isSelected ? 'bold' : 'medium'}
                  color={isSelected ? '#FFFFFF' : isDark ? '#D1D5DB' : '#4B5563'}
                  style={{ fontSize: 13 }}
                >
                  {isUrdu ? cat.labelUr : cat.labelEn}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Notifications List in Cards (Unread = FULL RED CARD, Read = Neutral Card) */}
      <FlatList
        data={filteredNotifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.listContainer,
          filteredNotifications.length === 0 && styles.emptyListContainer,
          { paddingBottom: Math.max(insets.bottom, 24) },
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyStateWrap}>
            <View
              style={[
                styles.emptyIconCircle,
                { backgroundColor: isDark ? '#1F2937' : '#F3F4F6' },
              ]}
            >
              <Ionicons
                name="notifications-off-outline"
                size={40}
                color={isDark ? '#6B7280' : '#9CA3AF'}
              />
            </View>
            <AppText
              variant="h3"
              weight="bold"
              color={isDark ? '#E5E7EB' : '#1F2937'}
              align="center"
              style={{ marginTop: 16 }}
            >
              {isUrdu ? 'کوئی نئی اطلاع نہیں' : 'No Notifications'}
            </AppText>
            <AppText
              variant="bodyMedium"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              align="center"
              style={{ marginTop: 6, maxWidth: 280 }}
            >
              {isUrdu
                ? 'آپ کی تمام نوٹیفیکیشنز وقت کے ساتھ یہاں نظر آئیں گی'
                : 'All your service alerts and updates will appear here.'}
            </AppText>
          </View>
        }
        renderItem={({ item }) => {
          const isUnread = !item.isRead;

          return (
            <TouchableOpacity
              activeOpacity={0.82}
              onPress={() => handleNotificationPress(item)}
              style={[
                styles.notificationCard,
                // Unread: FULL RED CARD | Read: Neutral Card
                isUnread
                  ? styles.fullRedCard
                  : isDark
                  ? styles.readCardDark
                  : styles.readCardLight,
              ]}
            >
              {/* Card Top Row: Title + Time (No icon) */}
              <View
                style={[
                  styles.cardHeaderRow,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
              >
                <AppText
                  variant="bodyLarge"
                  weight="bold"
                  color={isUnread ? '#FFFFFF' : isDark ? '#F9FAFB' : '#111827'}
                  style={[
                    styles.cardTitle,
                    { textAlign: isRTL ? 'right' : 'left' },
                  ]}
                  numberOfLines={1}
                >
                  {isUrdu ? item.titleUr : item.titleEn}
                </AppText>

                <AppText
                  variant="caption"
                  color={
                    isUnread
                      ? 'rgba(255, 255, 255, 0.85)'
                      : isDark
                      ? '#9CA3AF'
                      : '#6B7280'
                  }
                  style={[
                    styles.cardTime,
                    isUnread && { fontWeight: '700' },
                  ]}
                >
                  {isUrdu ? item.timeUr : item.timeEn}
                </AppText>
              </View>

              {/* Short Truncated Description */}
              <AppText
                variant="bodyMedium"
                color={
                  isUnread
                    ? 'rgba(255, 255, 255, 0.95)'
                    : isDark
                    ? '#9CA3AF'
                    : '#4B5563'
                }
                style={[
                  styles.cardDescription,
                  { textAlign: isRTL ? 'right' : 'left' },
                ]}
                numberOfLines={2}
                ellipsizeMode="tail"
              >
                {isUrdu ? item.messageUr : item.messageEn}
              </AppText>
            </TouchableOpacity>
          );
        }}
      />

      {/* Bottom Sheet Modal: Full Notification with Just Title and Description */}
      <Modal
        visible={!!selectedNotification}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setSelectedNotification(null)}
      >
        <View style={styles.modalBackdrop}>
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            activeOpacity={1}
            onPress={() => setSelectedNotification(null)}
          />

          <View
            style={[
              styles.bottomSheetCard,
              {
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                paddingBottom: Math.max(insets.bottom, 24),
              },
            ]}
          >
            {/* Drag Handle Bar */}
            <View style={styles.dragHandleWrap}>
              <View
                style={[
                  styles.dragHandleBar,
                  { backgroundColor: isDark ? '#4B5563' : '#D1D5DB' },
                ]}
              />
            </View>

            {/* Top Close Button */}
            <View
              style={[
                styles.modalHeaderRow,
                { flexDirection: isRTL ? 'row-reverse' : 'row' },
              ]}
            >
              <View style={{ flex: 1 }} />
              <TouchableOpacity
                onPress={() => setSelectedNotification(null)}
                style={[
                  styles.modalCloseBtn,
                  { backgroundColor: isDark ? '#374151' : '#F3F4F6' },
                ]}
                hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
              >
                <Ionicons
                  name="close"
                  size={20}
                  color={isDark ? '#F3F4F6' : '#374151'}
                />
              </TouchableOpacity>
            </View>

            {/* Content: Just Title and Description */}
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.modalContentScroll}
            >
              {/* Full Title */}
              <AppText
                variant="h2"
                weight="bold"
                color={isDark ? '#F9FAFB' : '#111827'}
                style={[
                  styles.modalTitle,
                  { textAlign: isRTL ? 'right' : 'left' },
                ]}
              >
                {selectedNotification
                  ? isUrdu
                    ? selectedNotification.titleUr
                    : selectedNotification.titleEn
                  : ''}
              </AppText>

              {/* Timestamp */}
              <AppText
                variant="caption"
                color={isDark ? '#9CA3AF' : '#6B7280'}
                style={[
                  styles.modalTime,
                  { textAlign: isRTL ? 'right' : 'left' },
                ]}
              >
                {selectedNotification
                  ? isUrdu
                    ? selectedNotification.timeUr
                    : selectedNotification.timeEn
                  : ''}
              </AppText>

              {/* Full Description / Content */}
              <AppText
                variant="bodyLarge"
                color={isDark ? '#E5E7EB' : '#374151'}
                style={[
                  styles.modalDescription,
                  { textAlign: isRTL ? 'right' : 'left' },
                ]}
              >
                {selectedNotification
                  ? isUrdu
                    ? selectedNotification.messageUr
                    : selectedNotification.messageEn
                  : ''}
              </AppText>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Confirmation Modal Sheet for Clear All Notifications */}
      <Modal
        visible={isClearModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsClearModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <TouchableOpacity
            style={StyleSheet.absoluteFill}
            activeOpacity={1}
            onPress={() => setIsClearModalVisible(false)}
          />

          <View
            style={[
              styles.clearConfirmSheet,
              {
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                paddingBottom: Math.max(insets.bottom, 24),
              },
            ]}
          >
            {/* Drag Handle Bar */}
            <View style={styles.dragHandleWrap}>
              <View
                style={[
                  styles.dragHandleBar,
                  { backgroundColor: isDark ? '#4B5563' : '#D1D5DB' },
                ]}
              />
            </View>

            {/* Trash Icon Circle */}
            <View
              style={[
                styles.confirmIconCircle,
                { backgroundColor: isDark ? 'rgba(220, 38, 38, 0.2)' : '#FEE2E2' },
              ]}
            >
              <Image
                source={require('../../../assets/icons/cache-trash.png')}
                style={[styles.confirmTrashIcon, { tintColor: '#DC2626' }]}
                resizeMode="contain"
              />
            </View>

            {/* Confirmation Title & Message */}
            <AppText
              variant="h3"
              weight="bold"
              color={isDark ? '#F9FAFB' : '#111827'}
              align="center"
              style={{ marginTop: 8 }}
            >
              {isUrdu ? 'تمام اطلاعات صاف کریں؟' : 'Clear All Notifications?'}
            </AppText>

            <AppText
              variant="bodyMedium"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              align="center"
              style={{ marginTop: 6, paddingHorizontal: 16 }}
            >
              {isUrdu
                ? 'کیا آپ واقعی تمام اطلاعات مٹانا چاہتے ہیں؟ یہ عمل واپس نہیں کیا جا سکتا۔'
                : 'Are you sure you want to clear all notifications? This action cannot be undone.'}
            </AppText>

            {/* Two Action Buttons: Clear All & Cancel */}
            <View style={styles.confirmButtonsCol}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleConfirmClearAll}
                style={styles.confirmClearBtn}
              >
                <AppText
                  variant="bodyLarge"
                  weight="bold"
                  color="#FFFFFF"
                  align="center"
                >
                  {isUrdu ? 'تمام صاف کریں' : 'Clear All'}
                </AppText>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => setIsClearModalVisible(false)}
                style={[
                  styles.confirmCancelBtn,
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
                >
                  {isUrdu ? 'منسوخ' : 'Cancel'}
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
    paddingBottom: 10,
    borderBottomWidth: 1,
  },
  headerTopRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  headerBtn: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dustbinIcon: {
    width: 20,
    height: 20,
  },
  settingsGearIcon: {
    width: 22,
    height: 22,
  },
  titleGroup: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 10,
  },
  unreadCountBadge: {
    backgroundColor: '#DC2626',
    borderRadius: 12,
    paddingHorizontal: 7,
    paddingVertical: 2,
    marginHorizontal: 8,
  },
  headerRightActions: {
    alignItems: 'center',
    gap: 4,
  },
  filterScroll: {
    gap: 8,
    paddingVertical: 4,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  listContainer: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 12,
  },
  emptyListContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Card Styles (No icons inside)
  notificationCard: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
  },
  // Unread FULL RED CARD (Vibrant Red)
  fullRedCard: {
    backgroundColor: '#DC2626',
    borderColor: '#B91C1C',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  // Read Neutral Card (Light Theme)
  readCardLight: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5E7EB',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  // Read Neutral Card (Dark Theme)
  readCardDark: {
    backgroundColor: '#1F2937',
    borderColor: '#374151',
  },
  cardHeaderRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  cardTitle: {
    fontSize: 15,
    flex: 1,
    marginRight: 8,
  },
  cardTime: {
    fontSize: 12,
    letterSpacing: -0.2,
  },
  cardDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  emptyStateWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 32,
  },
  emptyIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Bottom Sheet Modal Styles
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-end',
  },
  bottomSheetCard: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 22,
    paddingTop: 12,
    maxHeight: '75%',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 20,
  },
  dragHandleWrap: {
    alignItems: 'center',
    paddingVertical: 6,
  },
  dragHandleBar: {
    width: 44,
    height: 5,
    borderRadius: 2.5,
  },
  modalHeaderRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  modalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalContentScroll: {
    paddingBottom: 20,
  },
  modalTitle: {
    fontSize: 21,
    lineHeight: 28,
    marginBottom: 6,
  },
  modalTime: {
    fontSize: 13,
    marginBottom: 16,
  },
  modalDescription: {
    fontSize: 16,
    lineHeight: 25,
  },
  // Clear All Confirmation Sheet
  clearConfirmSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 22,
    paddingTop: 12,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 20,
  },
  confirmIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  confirmTrashIcon: {
    width: 26,
    height: 26,
  },
  confirmButtonsCol: {
    width: '100%',
    marginTop: 22,
    gap: 10,
  },
  confirmClearBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmCancelBtn: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default NotificationsScreen;
