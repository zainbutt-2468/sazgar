import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
  Modal,
  Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { useToast } from '../../components/ui/Toast';
import { AppText } from '../../components/ui/Text';
import { CustomerBottomTabBar } from '../../components/navigation/CustomerBottomTabBar';

export interface ChatHistoryScreenProps {
  onBack: () => void;
  onOpenChat: (chat: any) => void;
  onOpenHome?: () => void;
  onOpenMyJobs?: () => void;
  onOpenPostJob?: () => void;
  onOpenProfile?: () => void;
}

const PAST_CHATS = [
  {
    id: 'history-1',
    workerName: 'Kamran Haider',
    workerNameUr: 'کامران حیدر (پینٹر)',
    jobTitle: 'Living Room WeatherSheet Paint',
    jobTitleUr: 'ڈرائنگ روم پینٹ اور وال پالش',
    jobStatusLabel: 'Completed',
    jobStatusLabelUr: 'مکمل شدہ',
    avatar: require('../../../assets/icons/worker.png'),
    isOnline: false,
    lastMessage: 'سر کام مکمل ہو گیا ہے، شکریہ سازگار استعمال کرنے کا۔',
    lastMessageTime: '23 Oct',
    completedDate: '23 Oct 2026',
    messages: [
      {
        id: 'm1',
        sender: 'customer',
        type: 'text',
        text: 'دیوار کا کلر بالکل پرفیکٹ لگا ہے، شکریہ!',
        timestamp: '23 Oct 4:00 PM',
        status: 'seen',
      },
      {
        id: 'm2',
        sender: 'worker',
        type: 'text',
        text: 'سر کام مکمل ہو گیا ہے، شکریہ سازگار استعمال کرنے کا۔',
        timestamp: '23 Oct 4:05 PM',
        status: 'seen',
      },
    ],
  },
  {
    id: 'history-2',
    workerName: 'Noman Bashir',
    workerNameUr: 'نعمان بشیر (کارپینٹر)',
    jobTitle: 'Door Lock & Wooden Frame Fix',
    jobTitleUr: 'دروازے کے لاک اور چوکھٹ مرمت',
    jobStatusLabel: 'Completed',
    jobStatusLabelUr: 'مکمل شدہ',
    avatar: require('../../../assets/icons/worker.png'),
    isOnline: false,
    lastMessage: 'لاک کی گارنٹی رسید میں نے رسید کے ساتھ رکھ دی ہے۔',
    lastMessageTime: '21 Oct',
    completedDate: '21 Oct 2026',
    messages: [
      {
        id: 'm1',
        sender: 'worker',
        type: 'text',
        text: 'لاک کی گارنٹی رسید میں نے رسید کے ساتھ رکھ دی ہے۔',
        timestamp: '21 Oct 1:30 PM',
        status: 'seen',
      },
    ],
  },
  {
    id: 'history-3',
    workerName: 'Sajid Mehmood',
    workerNameUr: 'ساجد محمود (الیکٹریشن)',
    jobTitle: 'Ceiling Fan Installation & Wiring',
    jobTitleUr: 'چھت کے پنکھے کی فٹنگ',
    jobStatusLabel: 'Completed',
    jobStatusLabelUr: 'مکمل شدہ',
    avatar: require('../../../assets/icons/worker.png'),
    isOnline: false,
    lastMessage: 'سب کنکشن چیک کر لیے ہیں، بالکل ٹھیک چل رہے ہیں۔',
    lastMessageTime: '15 Oct',
    completedDate: '15 Oct 2026',
    messages: [
      {
        id: 'm1',
        sender: 'worker',
        type: 'text',
        text: 'سب کنکشن چیک کر لیے ہیں، بالکل ٹھیک چل رہے ہیں۔',
        timestamp: '15 Oct 5:45 PM',
        status: 'seen',
      },
    ],
  },
];

const SelectableAvatar: React.FC<{
  avatar: any;
  isSelected: boolean;
  isRTL: boolean;
}> = ({ avatar, isSelected, isRTL }) => {
  const anim = useRef(new Animated.Value(isSelected ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(anim, {
      toValue: isSelected ? 1 : 0,
      tension: 65,
      friction: 7,
      useNativeDriver: true,
    }).start();
  }, [isSelected]);

  const imageScale = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });

  const tickScale = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  return (
    <View
      style={[
        styles.avatarContainer,
        {
          marginRight: isRTL ? 0 : 12,
          marginLeft: isRTL ? 12 : 0,
        },
      ]}
    >
      {/* Worker Avatar Image - shrinks/swipes away on select */}
      <Animated.Image
        source={avatar}
        style={[
          styles.workerAvatar,
          {
            position: 'absolute',
            transform: [{ scale: imageScale }],
          },
        ]}
      />

      {/* Red Circular Tick Badge - springs in on select */}
      <Animated.View
        style={[
          styles.avatarTickBadge,
          {
            position: 'absolute',
            transform: [{ scale: tickScale }],
          },
        ]}
      >
        <Ionicons name="checkmark" size={26} color="#FFFFFF" />
      </Animated.View>
    </View>
  );
};

export const ChatHistoryScreen: React.FC<ChatHistoryScreenProps> = ({
  onBack,
  onOpenChat,
  onOpenHome,
  onOpenMyJobs,
  onOpenPostJob,
  onOpenProfile,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const { showToast } = useToast();
  const isUrdu = language === 'ur';

  const [chats, setChats] = useState(PAST_CHATS);
  const [selectedChatIds, setSelectedChatIds] = useState<string[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const isSelectionMode = selectedChatIds.length > 0;

  const handleToggleSelect = (chatId: string) => {
    setSelectedChatIds((prev) =>
      prev.includes(chatId) ? prev.filter((id) => id !== chatId) : [...prev, chatId]
    );
  };

  const handleCardLongPress = (chatId: string) => {
    if (!selectedChatIds.includes(chatId)) {
      setSelectedChatIds((prev) => [...prev, chatId]);
    }
  };

  const handleCardPress = (chat: any) => {
    if (isSelectionMode) {
      handleToggleSelect(chat.id);
    } else {
      onOpenChat({ ...chat, isReadOnly: true });
    }
  };

  const handleSelectAll = () => {
    if (selectedChatIds.length === chats.length) {
      setSelectedChatIds([]);
    } else {
      setSelectedChatIds(chats.map((c) => c.id));
    }
  };

  const handleCancelSelection = () => {
    setSelectedChatIds([]);
  };

  const handleConfirmDelete = () => {
    const count = selectedChatIds.length;
    setChats((prev) => prev.filter((c) => !selectedChatIds.includes(c.id)));
    setSelectedChatIds([]);
    setShowDeleteModal(false);
    showToast({
      type: 'success',
      title: isUrdu ? 'چیٹ ڈیلیٹ ہو گئی' : 'Chats Deleted',
      message: isUrdu
        ? `${count} منتخب شدہ چیٹس کامیابی سے ڈیلیٹ کر دی گئی ہیں`
        : `${count} selected chat(s) deleted successfully`,
    });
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
        {isSelectionMode ? (
          /* Selection Mode Header: Close (Cancel), Count, Select All, Trash */
          <>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={handleCancelSelection}
              style={styles.headerBackBtn}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons
                name="close"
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
              {isUrdu
                ? `${selectedChatIds.length} منتخب شدہ`
                : `${selectedChatIds.length} Selected`}
            </AppText>

            <View
              style={{
                flexDirection: isRTL ? 'row-reverse' : 'row',
                alignItems: 'center',
                gap: 8,
              }}
            >
              {/* Select All Toggle */}
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handleSelectAll}
                style={styles.headerSelectAllBtn}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons
                  name={
                    selectedChatIds.length === chats.length
                      ? 'checkbox'
                      : 'checkbox-outline'
                  }
                  size={24}
                  color="#DC2626"
                />
              </TouchableOpacity>

              {/* Delete Button */}
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => setShowDeleteModal(true)}
                style={styles.headerTrashBtn}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Image
                  source={require('../../../assets/icons/cache-trash.png')}
                  style={styles.headerTrashImg}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
          </>
        ) : (
          /* Normal Header: Back, Title, Trash (Clear All) */
          <>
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
              {isUrdu ? 'چیٹ ہسٹری' : 'Chat History'}
            </AppText>

            {chats.length > 0 ? (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  setSelectedChatIds(chats.map((c) => c.id));
                  setShowDeleteModal(true);
                }}
                style={styles.headerTrashBtn}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Image
                  source={require('../../../assets/icons/cache-trash.png')}
                  style={styles.headerTrashImg}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            ) : (
              <View style={{ width: 38 }} />
            )}
          </>
        )}
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + 85 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {chats.length === 0 ? (
          <View style={styles.emptyWrap}>
            <View style={styles.emptyIconCircle}>
              <Ionicons name="chatbubbles-outline" size={48} color="#9CA3AF" />
            </View>
            <AppText
              variant="h3"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              style={{ marginTop: 16 }}
            >
              {isUrdu ? 'کوئی چیٹ ہسٹری نہیں ہے' : 'No Chat History'}
            </AppText>
            <AppText
              variant="bodySmall"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              style={{ marginTop: 6 }}
            >
              {isUrdu
                ? 'تمام پرانی چیٹس صاف کر دی گئی ہیں'
                : 'All completed job chats have been cleared'}
            </AppText>
          </View>
        ) : (
          chats.map((chat) => {
            const isSelected = selectedChatIds.includes(chat.id);
            return (
              <TouchableOpacity
                key={chat.id}
                activeOpacity={0.82}
                onPress={() => handleCardPress(chat)}
                onLongPress={() => handleCardLongPress(chat.id)}
                delayLongPress={260}
                style={[
                  styles.chatCard,
                  {
                    backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                    borderColor: isDark ? '#374151' : '#F3F4F6',
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                  },
                ]}
              >
                {/* Selectable Avatar (Image flips back and tick pops up on select) */}
                <SelectableAvatar
                  avatar={chat.avatar}
                  isSelected={isSelected}
                  isRTL={isRTL}
                />

                {/* Information Column */}
                <View
                  style={[
                    styles.chatInfoCol,
                    { alignItems: isRTL ? 'flex-end' : 'flex-start' },
                  ]}
                >
                  <View
                    style={[
                      styles.cardTopRow,
                      { flexDirection: isRTL ? 'row-reverse' : 'row' },
                    ]}
                  >
                    <AppText
                      variant="bodyLarge"
                      weight="bold"
                      color={isDark ? '#FFFFFF' : '#111827'}
                      numberOfLines={1}
                      style={{ flex: 1 }}
                    >
                      {isUrdu ? chat.workerNameUr : chat.workerName}
                    </AppText>
                    <AppText
                      variant="caption"
                      color={isDark ? '#9CA3AF' : '#6B7280'}
                      style={{ marginLeft: 8 }}
                    >
                      {chat.lastMessageTime}
                    </AppText>
                  </View>

                  <AppText
                    variant="caption"
                    color="#DC2626"
                    weight="medium"
                    style={{ marginTop: 2 }}
                  >
                    {isUrdu ? chat.jobTitleUr : chat.jobTitle}
                  </AppText>

                  <AppText
                    variant="bodySmall"
                    color={isDark ? '#9CA3AF' : '#6B7280'}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                    style={{ marginTop: 4, fontSize: 13 }}
                  >
                    {chat.lastMessage}
                  </AppText>
                </View>

                {!isSelectionMode && (
                  <Ionicons
                    name={isRTL ? 'chevron-back' : 'chevron-forward'}
                    size={18}
                    color={isDark ? '#6B7280' : '#9CA3AF'}
                    style={{ marginLeft: 8 }}
                  />
                )}
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>

      {/* Delete Confirmation Bottom Sheet Modal (Matches Logout Modal Design) */}
      <Modal
        visible={showDeleteModal}
        transparent={true}
        animationType="slide"
        statusBarTranslucent={true}
        onRequestClose={() => setShowDeleteModal(false)}
      >
        <View style={styles.bottomSheetBackdrop}>
          {/* Dimmed backdrop outside card */}
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => setShowDeleteModal(false)}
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
            {/* Trash Icon Circle */}
            <View
              style={[
                styles.trashIconCircle,
                { backgroundColor: isDark ? '#7F1D1D30' : '#FEE2E2' },
              ]}
            >
              <Image
                source={require('../../../assets/icons/cache-trash.png')}
                style={{
                  width: 30,
                  height: 30,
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
              {isUrdu
                ? `کیا آپ ${selectedChatIds.length} چیٹس ڈیلیٹ کرنا چاہتے ہیں؟`
                : `Delete ${selectedChatIds.length} selected chat${
                    selectedChatIds.length > 1 ? 's' : ''
                  }?`}
            </AppText>

            {/* Subtitle */}
            <AppText
              variant="bodyMedium"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              align="center"
              style={{ marginTop: 6, paddingHorizontal: 16, lineHeight: 21 }}
            >
              {isUrdu
                ? `کیا آپ واقعی منتخب کردہ ${selectedChatIds.length} چیٹس کو ہسٹری سے ڈیلیٹ کرنا چاہتے ہیں؟ یہ عمل واپس نہیں ہو سکتا۔`
                : `Are you sure you want to delete ${selectedChatIds.length} selected chat(s) from history? This action cannot be undone.`}
            </AppText>

            {/* Action Buttons */}
            <View style={styles.sheetButtonsWrap}>
              {/* Confirm Delete Button */}
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleConfirmDelete}
                style={styles.sheetClearBtn}
              >
                <AppText
                  variant="bodyLarge"
                  weight="bold"
                  color="#FFFFFF"
                  align="center"
                  numberOfLines={1}
                >
                  {isUrdu
                    ? `ڈیلیٹ کریں (${selectedChatIds.length})`
                    : `Delete (${selectedChatIds.length})`}
                </AppText>
              </TouchableOpacity>

              {/* Cancel Button */}
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => setShowDeleteModal(false)}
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
                  {isUrdu ? 'منسوخ' : 'Cancel'}
                </AppText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Unified Bottom Tab Bar */}
      <CustomerBottomTabBar
        activeTab="chat"
        onPressHome={onOpenHome}
        onPressMyJobs={onOpenMyJobs}
        onPressPostJob={onOpenPostJob}
        onPressChat={() => {}}
        onPressProfile={onOpenProfile}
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
    paddingBottom: 12,
    borderBottomWidth: 1,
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
  headerSelectAllBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTrashBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTrashImg: {
    width: 25,
    height: 25,
    tintColor: '#DC2626',
  },
  listContent: {
    padding: 16,
    gap: 12,
  },
  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
  },
  emptyIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  workerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F3F4F6',
  },
  avatarTickBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 3,
  },
  chatInfoCol: {
    flex: 1,
  },
  cardTopRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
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
  trashIconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 10,
  },
  sheetButtonsWrap: {
    marginTop: 20,
    gap: 10,
  },
  sheetClearBtn: {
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

export default ChatHistoryScreen;
