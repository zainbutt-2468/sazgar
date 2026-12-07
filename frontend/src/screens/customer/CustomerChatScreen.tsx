import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
  Animated,
  PanResponder,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { useToast } from '../../components/ui/Toast';
import { AppText } from '../../components/ui/Text';
import { CustomerBottomTabBar } from '../../components/navigation/CustomerBottomTabBar';
import { ChatMessage } from './ChatConversationScreen';

const isUrduText = (str?: string) => Boolean(str && /[\u0600-\u06FF]/.test(str));

export interface RunningJobChat {
  id: string;
  workerName: string;
  workerNameUr: string;
  workerPhone: string;
  jobTitle: string;
  jobTitleUr: string;
  jobStatusLabel: string;
  jobStatusLabelUr: string;
  avatar: any;
  isOnline: boolean;
  lastMessageTime: string;
  unreadCount: number;
  messages: ChatMessage[];
}

export interface CustomerChatScreenProps {
  onBack?: () => void;
  onSelectChat?: (chat: RunningJobChat) => void;
  onOpenHome?: () => void;
  onOpenMyJobs?: () => void;
  onOpenPostJob?: () => void;
  onOpenProfile?: () => void;
  onOpenChatHistory?: () => void;
}

export const ACTIVE_RUNNING_CHATS: RunningJobChat[] = [
  {
    id: 'chat-1',
    workerName: 'Tariq Mehmood',
    workerNameUr: 'طارق محمود (الیکٹریشن)',
    workerPhone: '+92 301 5551234',
    jobTitle: 'Inverter & UPS Wiring Fix',
    jobTitleUr: 'انورٹر اور یو پی ایس وائرنگ',
    jobStatusLabel: 'In Progress',
    jobStatusLabelUr: 'کام جاری ہے',
    avatar: require('../../../assets/icons/worker.png'),
    isOnline: true,
    lastMessageTime: '10:42 AM',
    unreadCount: 2,
    messages: [
      {
        id: 'm1',
        sender: 'customer',
        type: 'text',
        text: 'السلام علیکم طارق بھائی، آپ کب تک پہنچیں گے؟',
        timestamp: '10:15 AM',
        status: 'seen',
      },
      {
        id: 'm2',
        sender: 'worker',
        type: 'text',
        text: 'وعلیکم السلام سر، میں 10 منٹ میں آپ کے گھر پہنچ رہا ہوں۔',
        timestamp: '10:18 AM',
        status: 'seen',
      },
      {
        id: 'm3',
        sender: 'customer',
        type: 'text',
        text: 'ٹھیک ہے، گیٹ کھول دیا ہے۔',
        timestamp: '10:20 AM',
        status: 'seen',
      },
      {
        id: 'm4',
        sender: 'worker',
        type: 'text',
        text: 'سر، میں نے مین بریکر چیک کر لیا ہے، اب فیوز تبدیل کر رہا ہوں۔',
        timestamp: '10:42 AM',
        status: 'sent',
      },
    ],
  },
  {
    id: 'chat-2',
    workerName: 'Rashid Ali',
    workerNameUr: 'راشد علی (اے سی سروس)',
    workerPhone: '+92 302 4447890',
    jobTitle: 'AC Gas Refill & Deep Cleaning',
    jobTitleUr: 'اے سی گیس ریفل اور سروس',
    jobStatusLabel: 'On the Way',
    jobStatusLabelUr: 'راستے میں ہے',
    avatar: require('../../../assets/icons/worker.png'),
    isOnline: true,
    lastMessageTime: '11:05 AM',
    unreadCount: 1,
    messages: [
      {
        id: 'm1',
        sender: 'worker',
        type: 'text',
        text: 'السلام علیکم سر، کیا آپ نے ریموٹ چیک کیا ہے؟',
        timestamp: '10:50 AM',
        status: 'seen',
      },
      {
        id: 'm2',
        sender: 'customer',
        type: 'text',
        text: 'جی، یونٹ آن ہوتا ہے پر کولنگ بالکل نہیں ہے۔',
        timestamp: '10:55 AM',
        status: 'seen',
      },
      {
        id: 'm3',
        sender: 'worker',
        type: 'text',
        text: 'میں ضروری گیس سلنڈر لے کر نکل چکا ہوں، 15 منٹ میں پہنچتا ہوں۔',
        timestamp: '11:05 AM',
        status: 'sent',
      },
    ],
  },
  {
    id: 'chat-3',
    workerName: 'Muhammad Zahid',
    workerNameUr: 'محمد زاہد (پلمبر)',
    workerPhone: '+92 304 8882345',
    jobTitle: 'Water Motor & Leakage Repair',
    jobTitleUr: 'پانی موٹر اور پائپ لیکیج مرمت',
    jobStatusLabel: 'In Progress',
    jobStatusLabelUr: 'کام جاری ہے',
    avatar: require('../../../assets/icons/worker.png'),
    isOnline: false,
    lastMessageTime: '09:30 AM',
    unreadCount: 0,
    messages: [
      {
        id: 'm1',
        sender: 'customer',
        type: 'text',
        text: 'موٹر پریشر نہیں دے رہی تھی، کیا سامان تبدیل کرنا پڑے گا؟',
        timestamp: '09:10 AM',
        status: 'seen',
      },
      {
        id: 'm2',
        sender: 'worker',
        type: 'text',
        text: 'موٹر کی نئی سیل فٹ کر دی ہے، اب پائپ فٹنگ کر رہا ہوں۔',
        timestamp: '09:30 AM',
        status: 'seen',
      },
    ],
  },
];

interface SwipeableChatCardProps {
  chat: RunningJobChat;
  isUrdu: boolean;
  isRTL: boolean;
  isDark: boolean;
  onPress: () => void;
  onDelete: (chatId: string) => void;
}

const SwipeableChatCard: React.FC<SwipeableChatCardProps> = ({
  chat,
  isUrdu,
  isRTL,
  isDark,
  onPress,
  onDelete,
}) => {
  const translateX = useRef(new Animated.Value(0)).current;
  const itemHeight = useRef(new Animated.Value(1)).current;
  const isSwipedOpen = useRef(false);

  const executeDelete = (direction: number = 500) => {
    Animated.timing(translateX, {
      toValue: direction,
      duration: 180,
      useNativeDriver: true,
    }).start(() => {
      Animated.timing(itemHeight, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start(() => {
        onDelete(chat.id);
      });
    });
  };

  const closeSwipe = () => {
    Animated.spring(translateX, {
      toValue: 0,
      tension: 40,
      friction: 7,
      useNativeDriver: true,
    }).start(() => {
      isSwipedOpen.current = false;
    });
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return (
          Math.abs(gestureState.dx) > 10 &&
          Math.abs(gestureState.dx) > Math.abs(gestureState.dy) * 1.3
        );
      },
      onPanResponderMove: (_, gestureState) => {
        translateX.setValue(gestureState.dx);
      },
      onPanResponderRelease: (_, gestureState) => {
        // Only if swiped all the way to the right -> delete
        if (gestureState.dx > 140 || gestureState.vx > 1.0) {
          executeDelete(500);
        }
        // Only if swiped all the way to the left -> delete
        else if (gestureState.dx < -140 || gestureState.vx < -1.0) {
          executeDelete(-500);
        }
        // If not dragged all the way to delete -> automatically spring back to normal!
        else {
          closeSwipe();
        }
      },
      onPanResponderTerminate: () => {
        closeSwipe();
      },
    })
  ).current;

  const lastMsg =
    chat.messages && chat.messages.length > 0
      ? chat.messages[chat.messages.length - 1]
      : null;
  const lastMsgPreview =
    lastMsg?.type === 'voice'
      ? isUrdu
        ? '🎤 وائس میسج'
        : '🎤 Voice message'
      : lastMsg?.text || '';

  return (
    <Animated.View
      style={[
        styles.swipeRowWrapper,
        {
          opacity: itemHeight,
          maxHeight: itemHeight.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 140],
          }),
          marginBottom: itemHeight.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 10],
          }),
        },
      ]}
    >
      {/* Full Red Delete Background Layer extending end-to-end behind card */}
      <View style={styles.deleteBackground}>
        {/* Left Side Trigger (revealed when swiped to the right) */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => executeDelete(500)}
          style={styles.deleteSideAction}
        >
          <Image
            source={require('../../../assets/icons/cache-trash.png')}
            style={styles.swipeTrashImg}
            resizeMode="contain"
          />
          <AppText
            variant="caption"
            weight="bold"
            color="#FFFFFF"
            style={{ marginLeft: 6, fontSize: 13 }}
          >
            {isUrdu ? 'ڈیلیٹ' : 'Delete'}
          </AppText>
        </TouchableOpacity>

        {/* Right Side Trigger (revealed when swiped to the left) */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => executeDelete(-500)}
          style={styles.deleteSideAction}
        >
          <AppText
            variant="caption"
            weight="bold"
            color="#FFFFFF"
            style={{ marginRight: 6, fontSize: 13 }}
          >
            {isUrdu ? 'ڈیلیٹ' : 'Delete'}
          </AppText>
          <Image
            source={require('../../../assets/icons/cache-trash.png')}
            style={styles.swipeTrashImg}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* Foreground Swiping Chat Card */}
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.chatCard,
          {
            transform: [{ translateX }],
            backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
            borderColor: isDark ? '#374151' : '#F3F4F6',
          },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={() => {
            if (isSwipedOpen.current) {
              closeSwipe();
            } else {
              onPress();
            }
          }}
          style={[
            styles.cardInnerTouch,
            { flexDirection: isRTL ? 'row-reverse' : 'row' },
          ]}
        >
          {/* Avatar + Online Dot */}
          <View
            style={[
              styles.avatarWrap,
              {
                marginRight: isRTL ? 0 : 12,
                marginLeft: isRTL ? 12 : 0,
              },
            ]}
          >
            <Image source={chat.avatar} style={styles.workerAvatar} />
            {chat.isOnline && (
              <View
                style={[
                  styles.onlineDot,
                  { borderColor: isDark ? '#1F2937' : '#FFFFFF' },
                ]}
              />
            )}
          </View>

          {/* Worker Name, Job Title & 1-Line Last Message Preview */}
          <View
            style={[
              styles.nameCol,
              {
                alignItems: isRTL ? 'flex-end' : 'flex-start',
                paddingRight: isRTL ? 12 : 6,
                paddingLeft: isRTL ? 6 : 12,
              },
            ]}
          >
            <AppText
              variant="bodyLarge"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              numberOfLines={1}
              style={styles.workerNameText}
            >
              {isUrdu ? chat.workerNameUr : chat.workerName}
            </AppText>
            <AppText
              variant="caption"
              color="#DC2626"
              weight="medium"
              numberOfLines={1}
              style={{ marginTop: 2, fontSize: 12.5 }}
            >
              {isUrdu ? chat.jobTitleUr : chat.jobTitle}
            </AppText>

            {/* 1-Line Last Message with ellipsis */}
            {Boolean(lastMsgPreview) && (
              <AppText
                variant="bodySmall"
                color={
                  chat.unreadCount > 0
                    ? isDark
                      ? '#F3F4F6'
                      : '#1F2937'
                    : isDark
                    ? '#9CA3AF'
                    : '#6B7280'
                }
                weight={chat.unreadCount > 0 ? 'semiBold' : 'regular'}
                numberOfLines={1}
                ellipsizeMode="tail"
                style={{
                  marginTop: 3,
                  fontSize: 13,
                  alignSelf: 'stretch',
                  textAlign: isUrduText(lastMsgPreview) ? 'right' : 'left',
                  paddingHorizontal: 2,
                }}
              >
                {lastMsgPreview}
              </AppText>
            )}
          </View>

          {/* Right Side: Time + Unread Count Number Badge */}
          <View
            style={[
              styles.rightCol,
              {
                alignItems: isRTL ? 'flex-start' : 'flex-end',
                marginLeft: isRTL ? 0 : 8,
                marginRight: isRTL ? 8 : 0,
              },
            ]}
          >
            <AppText
              variant="caption"
              color={
                chat.unreadCount > 0
                  ? '#DC2626'
                  : isDark
                  ? '#9CA3AF'
                  : '#6B7280'
              }
              weight={chat.unreadCount > 0 ? 'bold' : 'regular'}
              style={{ fontSize: 11.5 }}
            >
              {chat.lastMessageTime}
            </AppText>

            {chat.unreadCount > 0 && (
              <View style={styles.unreadBadge}>
                <AppText
                  variant="caption"
                  weight="bold"
                  color="#FFFFFF"
                  style={styles.unreadText}
                >
                  {chat.unreadCount}
                </AppText>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
};

export const CustomerChatScreen: React.FC<CustomerChatScreenProps> = ({
  onBack,
  onSelectChat,
  onOpenHome,
  onOpenMyJobs,
  onOpenPostJob,
  onOpenProfile,
  onOpenChatHistory,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const isUrdu = language === 'ur';
  const { showToast } = useToast();

  const [chats, setChats] = useState<RunningJobChat[]>(ACTIVE_RUNNING_CHATS);

  const handleDeleteChat = (chatId: string) => {
    setChats((prev) => prev.filter((c) => c.id !== chatId));
    showToast({
      type: 'success',
      title: isUrdu ? 'چیٹ کامیابی سے ڈیلیٹ کر دی گئی' : 'Chat deleted successfully',
    });
  };

  const handlePressChat = (chat: RunningJobChat) => {
    // Clear unread count on press
    setChats((prev) =>
      prev.map((c) => (c.id === chat.id ? { ...c, unreadCount: 0 } : c))
    );
    onSelectChat?.({ ...chat, unreadCount: 0 });
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? '#111827' : '#F9FAFB' },
      ]}
    >
      {/* Top Header - Matches other app pages with centered title */}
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
          {isUrdu ? 'چیٹس' : 'Messages'}
        </AppText>

        <View style={{ width: 38 }} />
      </View>

      {/* Black & White Chat History Button above messages list */}
      {onOpenChatHistory && (
        <View style={styles.topHistoryBtnWrap}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={onOpenChatHistory}
            style={[
              styles.fullRedHistoryBtn,
              {
                backgroundColor: isDark ? '#FFFFFF' : '#111827',
                borderColor: isDark ? '#E5E7EB' : '#111827',
                shadowColor: isDark ? '#FFFFFF' : '#000000',
              },
            ]}
          >
            <AppText
              variant="bodyLarge"
              weight="bold"
              color={isDark ? '#111827' : '#FFFFFF'}
              align="center"
              style={styles.historyBtnText}
            >
              {isUrdu ? 'چیٹ ہسٹری' : 'Chat History'}
            </AppText>
          </TouchableOpacity>
        </View>
      )}

      {/* Chat List - Clean & Responsive: Avatar + Name + Time + Unread Count Badge */}
      <ScrollView
        contentContainerStyle={[
          styles.chatListScroll,
          { paddingBottom: insets.bottom + 85 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {chats.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Ionicons
              name="chatbubbles-outline"
              size={48}
              color="#DC2626"
            />
            <AppText
              variant="h3"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              style={{ marginTop: 14 }}
            >
              {isUrdu ? 'اس وقت کوئی چیٹ نہیں ہے' : 'No Active Chats'}
            </AppText>
          </View>
        ) : (
          chats.map((chat) => (
            <SwipeableChatCard
              key={chat.id}
              chat={chat}
              isUrdu={isUrdu}
              isRTL={isRTL}
              isDark={isDark}
              onPress={() => handlePressChat(chat)}
              onDelete={handleDeleteChat}
            />
          ))
        )}
      </ScrollView>

      {/* Unified Bottom Tab Bar */}
      <CustomerBottomTabBar
        activeTab="chat"
        onPressHome={() => (onOpenHome ? onOpenHome() : onBack?.())}
        onPressMyJobs={() => onOpenMyJobs?.()}
        onPressPostJob={() => onOpenPostJob?.()}
        onPressChat={() => {}}
        onPressProfile={() => onOpenProfile?.()}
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
  topHistoryBtnWrap: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },
  fullRedHistoryBtn: {
    width: '100%',
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 4,
    elevation: 3,
  },
  historyBtnText: {
    fontSize: 15.5,
  },
  chatListScroll: {
    padding: 16,
    paddingTop: 8,
    gap: 0,
  },
  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  swipeRowWrapper: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 14,
  },
  deleteBackground: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: '100%',
    backgroundColor: '#DC2626',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  deleteSideAction: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
  },
  swipeTrashImg: {
    width: 25,
    height: 25,
    tintColor: '#FFFFFF',
  },
  chatCard: {
    borderRadius: 14,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 2,
  },
  cardInnerTouch: {
    paddingVertical: 14,
    paddingHorizontal: 14,
    alignItems: 'center',
    width: '100%',
  },
  avatarWrap: {
    position: 'relative',
    marginRight: 12,
  },
  workerAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F3F4F6',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#10B981',
    borderWidth: 2,
  },
  nameCol: {
    flex: 1,
    justifyContent: 'center',
  },
  workerNameText: {
    fontSize: 16,
  },
  rightCol: {
    justifyContent: 'center',
    gap: 6,
  },
  unreadBadge: {
    backgroundColor: '#DC2626',
    borderRadius: 10,
    minWidth: 22,
    height: 20,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadText: {
    fontSize: 11,
    includeFontPadding: false,
  },
});

export default CustomerChatScreen;
