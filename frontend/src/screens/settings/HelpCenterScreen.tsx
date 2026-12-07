import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  Linking,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';
import { useToast } from '../../components/ui/Toast';
import { fontFamilies } from '../../theme/typography';

const CHAT_STORAGE_KEY = '@sazgar_help_chat_history_v1';
const CHAT_EXPIRY_MS = 3 * 60 * 60 * 1000; // 3 hours

const isUrduText = (str?: string) => Boolean(str && /[\u0600-\u06FF]/.test(str));

export interface HelpCenterScreenProps {
  onBack: () => void;
  onNavigateContactSupport?: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  time: string;
  action?: {
    type: 'call' | 'contact_support';
    label: string;
  };
}

export const HelpCenterScreen: React.FC<HelpCenterScreenProps> = ({
  onBack,
  onNavigateContactSupport,
}) => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const { showToast } = useToast();

  const isUrdu = language === 'ur';
  const isTablet = width > 550;
  const horizontalPadding = isTablet ? 24 : 16;

  const scrollViewRef = useRef<any>(null);

  const getCurrentTime = () => {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const strMinutes = minutes < 10 ? '0' + minutes : minutes;
    return `${hours}:${strMinutes} ${ampm}`;
  };

  const initialWelcomeMessage: ChatMessage = {
    id: 'welcome_1',
    sender: 'ai',
    text: isUrdu
      ? 'السلام علیکم! میں سازگار کا اسمارٹ اے آئی اسسٹنٹ ہوں۔ میں آپ کی سروس بکنگ، تصدیق شدہ کاریگر کی تلاش، ریٹس، یا ایپ کے استعمال میں فوری مدد کر سکتا ہوں۔ آپ مجھ سے کوئی بھی سوال پوچھ سکتے ہیں!'
      : 'Hello! I am Sazgar’s Smart AI Assistant. I can instantly assist you with finding verified pros, booking services, visit charges, or troubleshooting. How can I help you today?',
    time: getCurrentTime(),
  };

  const [messages, setMessages] = useState<ChatMessage[]>([initialWelcomeMessage]);
  const [inputText, setInputText] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [isHistoryLoaded, setIsHistoryLoaded] = useState<boolean>(false);

  // Load chat history from AsyncStorage (expires after 3 hours)
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const stored = await AsyncStorage.getItem(CHAT_STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          const age = Date.now() - (parsed.timestamp || 0);
          if (age < CHAT_EXPIRY_MS && Array.isArray(parsed.messages) && parsed.messages.length > 0) {
            setMessages(parsed.messages);
            setIsHistoryLoaded(true);
            return;
          } else {
            // Expired after 3 hours, clean up storage
            await AsyncStorage.removeItem(CHAT_STORAGE_KEY);
          }
        }
      } catch (err) {
        console.warn('Failed to load chat history:', err);
      }
      setIsHistoryLoaded(true);
    };

    loadHistory();
  }, []);

  // Save chat history to AsyncStorage (refreshes 3-hour expiry timestamp on activity)
  useEffect(() => {
    if (!isHistoryLoaded) return;
    const saveHistory = async () => {
      try {
        if (messages.length > 1) {
          const payload = {
            timestamp: Date.now(),
            messages,
          };
          await AsyncStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(payload));
        } else {
          await AsyncStorage.removeItem(CHAT_STORAGE_KEY);
        }
      } catch (err) {
        console.warn('Failed to save chat history:', err);
      }
    };

    saveHistory();
  }, [messages, isHistoryLoaded]);

  // Suggestions only appear first time (when user hasn't started conversing)
  const showSuggestions = messages.length <= 1;

  // Quick suggestion chips
  const quickSuggestions = isUrdu
    ? [
        'کاریگر کیسے بک کریں؟',
        'وزٹ فیس اور ریٹس کیا ہیں؟',
        'ورکرز کی تصدیق کیسے ہوتی ہے؟',
        'موبائل نمبر کیسے تبدیل کریں؟',
        'ہیلپ لائن یا نمائندے سے بات',
      ]
    : [
        'How to book a worker?',
        'What are the visit charges?',
        'How are workers verified?',
        'How to change phone number?',
        'Contact helpline representative',
      ];

  // Auto-scroll to bottom when new message arrives
  useEffect(() => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages, isTyping]);

  // Intelligent AI Knowledge Base Responses
  const generateAIResponse = (userQuery: string): { text: string; action?: ChatMessage['action'] } => {
    const q = userQuery.toLowerCase().trim();

    // 1. Booking / Finding Worker
    if (
      q.includes('book') ||
      q.includes('بک') ||
      q.includes('worker') ||
      q.includes('کاریگر') ||
      q.includes('plumber') ||
      q.includes('electrician') ||
      q.includes('مستری')
    ) {
      return {
        text: isUrdu
          ? 'سازگار ایپ پر کاریگر بک کرنا نہایت آسان ہے:\n1. ڈیش بورڈ پر اپنی مطلوبہ سروس (الیکٹریشن، پلمبر، اے سی سروس وغیرہ) منتخب کریں۔\n2. قریبی تصدیق شدہ کاریگر دیکھیں، ان کے جائزے اور ریٹنگز چیک کریں۔\n3. "بکنگ کریں" پر کلک کریں، تاریخ اور وقت درج کریں، کاریگر آپ کے بتائے ہوئے وقت پر حاضر ہو جائے گا۔'
          : 'Booking a professional on Sazgar is simple:\n1. Select your required service (Electrician, Plumber, AC Repair, etc.) from the dashboard.\n2. Review nearby verified pros, customer reviews, and ratings.\n3. Tap "Book Now", choose your preferred date and time, and the pro will arrive at your doorstep.',
      };
    }

    // 2. Pricing / Rates / Charges
    if (
      q.includes('rate') ||
      q.includes('price') ||
      q.includes('charge') ||
      q.includes('فیس') ||
      q.includes('ریٹ') ||
      q.includes('پیسے') ||
      q.includes('قیمت')
    ) {
      return {
        text: isUrdu
          ? 'سازگار پر چارجز مکمل طور پر شفاف ہیں:\n• ہر سروس کی ایک بنیادی وزٹ فیس (تقریباً 450 سے 600 روپے) ہوتی ہے جس میں کاریگر کا معائنہ شامل ہوتا ہے۔\n• کام کی نوعیت کے مطابق کاریگر کام شروع کرنے سے پہلے آپ کو تخمینہ بتائے گا۔ آپ کی منظوری کے بعد ہی کام شروع ہوگا۔'
          : 'Sazgar offers 100% transparent pricing:\n• Standard initial visit fees range between Rs. 450 to 600 for inspection.\n• Any repair material or labor charges will be clearly quoted by the verified professional before starting work, with no hidden costs.',
      };
    }

    // 3. Verification / Safety / Security
    if (
      q.includes('verify') ||
      q.includes('safe') ||
      q.includes('security') ||
      q.includes('تصدیق') ||
      q.includes('سیفٹی') ||
      q.includes('حفاظت') ||
      q.includes('نادرا')
    ) {
      return {
        text: isUrdu
          ? 'سازگار پر آپ کا تحفظ ہماری اولین ترجیح ہے:\n• تمام ورکرز نادرا شناختی کارڈ اور پولیس کرمنل ریکارڈ چیک کے بعد رجسٹر ہوتے ہیں۔\n• ایمرجنسی میں سائیڈ مینو کے "تحفظ سینٹر" سے 15 پولیس، 1122 ایمبولینس اور فائر بریگیڈ کو براہِ راست ایک کلک پر کال کر سکتے ہیں۔'
          : 'Your safety is our top priority:\n• Every service provider undergoes mandatory NADRA biometric & criminal background checks.\n• You can also access the "Safety Center" from the side menu for immediate one-tap calling to Police (15) and Rescue 1122.',
      };
    }

    // 4. Change Phone Number / Profile
    if (
      q.includes('phone') ||
      q.includes('number') ||
      q.includes('profile') ||
      q.includes('فون') ||
      q.includes('نمبر') ||
      q.includes('پروفائل') ||
      q.includes('تبدیل')
    ) {
      return {
        text: isUrdu
          ? 'اپنا فون نمبر یا پروفائل تبدیل کرنے کے لیے:\n1. سیٹنگز یا سائیڈ مینو سے "میری پروفائل" کھولیں۔\n2. "فون نمبر تبدیل کریں" پر کلک کریں۔\n3. اپنا نیا 10 ہندسوں کا موبائل نمبر درج کریں اور "Verify Number" دبائیں۔ نیا نمبر فوراً اپڈیٹ ہو جائے گا۔'
          : 'To update your registered phone number:\n1. Open "My Profile" from Settings or the side menu.\n2. Tap "Change Phone Number".\n3. Enter your new 10-digit mobile number and tap "Verify Number". It will be updated instantly.',
      };
    }

    // 5. Delete Account
    if (
      q.includes('delete') ||
      q.includes('حذف') ||
      q.includes('ختم') ||
      q.includes('اکاؤنٹ')
    ) {
      return {
        text: isUrdu
          ? 'اکاؤنٹ حذف کرنے کے لیے:\n1. "میری پروفائل" پر جائیں۔\n2. نیچے خطرناک زون (Danger Zone) میں "اکاؤنٹ حذف کریں" پر کلک کریں۔\n3. 10 سیکنڈ کے حفاظتی ٹائمر کے بعد "Delete My Account" بٹن دبائیں۔'
          : 'To delete your account:\n1. Go to "My Profile".\n2. Scroll down to Danger Zone and select "Delete Account".\n3. A 10-second security timer will ensure no accidental deletion, after which you can confirm.',
      };
    }

    // 6. Helpline / Human Representative / Talk to agent
    if (
      q.includes('helpline') ||
      q.includes('support') ||
      q.includes('call') ||
      q.includes('agent') ||
      q.includes('نمائندے') ||
      q.includes('ہیلپ لائن') ||
      q.includes('کال') ||
      q.includes('بات') ||
      q.includes('انسان')
    ) {
      return {
        text: isUrdu
          ? 'ہماری سپورٹ ٹیم 24 گھنٹے آپ کی خدمت کے لیے حاضر ہے! آپ سازگار کی آفیشل ہیلپ لائن +92 300 1234567 پر فوری رابطہ کر سکتے ہیں یا نیچے دیے گئے بٹن پر کلک کریں۔'
          : 'Our dedicated customer care team is available 24/7! You can directly reach us at +92 300 1234567 or email support@sazgar.pk.',
        action: {
          type: 'call',
          label: isUrdu ? 'سازگار ہیلپ لائن کال کریں (+92 300 1234567)' : 'Call Sazgar Helpline (+92 300 1234567)',
        },
      };
    }

    // Default intelligent fallback
    return {
      text: isUrdu
        ? `آپ کا سوال: "${userQuery}" وصول ہو گیا ہے۔ سازگار پلیٹ فارم پر آپ الیکٹریشن، پلمبر، کارپینٹر اور اے سی ٹیکنیشن فوری بک کر سکتے ہیں۔ اگر آپ کو کسی مسئلے میں فوری مدد چاہیے تو نیچے ہمارے سپورٹ نمائندے سے بھی رابطہ کر سکتے ہیں۔`
        : `Thank you for your message regarding: "${userQuery}". Sazgar connects you with certified home maintenance pros in your area. If you need urgent live assistance, please feel free to reach out to our dedicated support team.`,
      action: {
        type: 'contact_support',
        label: isUrdu ? 'کسٹمر سپورٹ سے رابطہ کریں' : 'Contact Support Representative',
      },
    };
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text) return;

    Keyboard.dismiss();
    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text,
      time: getCurrentTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate natural AI thinking & response delay
    setTimeout(() => {
      const aiReply = generateAIResponse(text);
      const aiMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: aiReply.text,
        time: getCurrentTime(),
        action: aiReply.action,
      };
      setIsTyping(false);
      setMessages((prev) => [...prev, aiMsg]);
    }, 750);
  };

  const handleActionPress = async (action: ChatMessage['action']) => {
    if (!action) return;
    if (action.type === 'call') {
      const url = 'tel:+923001234567';
      try {
        const supported = await Linking.canOpenURL(url);
        if (supported) {
          await Linking.openURL(url);
        } else {
          showToast({
            type: 'info',
            title: isUrdu ? 'ہیلپ لائن' : 'Helpline',
            message: '+92 300 1234567',
          });
        }
      } catch {
        showToast({
          type: 'info',
          title: isUrdu ? 'ہیلپ لائن' : 'Helpline',
          message: '+92 300 1234567',
        });
      }
    } else if (action.type === 'contact_support') {
      if (onNavigateContactSupport) {
        onNavigateContactSupport();
      } else {
        handleActionPress({ type: 'call', label: '+92 300 1234567' });
      }
    }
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

        {/* Title & Online Status */}
        <View style={styles.headerTitleWrap}>
          <AppText
            variant="h3"
            weight="bold"
            color={isDark ? '#FFFFFF' : '#111827'}
            numberOfLines={1}
            align="center"
            style={styles.headerTitle}
          >
            {isUrdu ? 'ہیلپ سینٹر' : 'Help Center'}
          </AppText>
          <View style={[styles.onlineStatusRow, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
            <AppText
              variant="caption"
              weight="medium"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              style={{ fontSize: 11 }}
            >
              {isUrdu ? 'سازگار AI اسسٹنٹ • 24/7 آن لائن' : 'Sazgar AI Assistant • Online'}
            </AppText>
          </View>
        </View>

        <View style={{ width: 38 }} />
      </View>

      {/* Main Chat Interface */}
      <KeyboardAvoidingView
        style={styles.chatWrapper}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? insets.top + 50 : 0}
      >
        {/* Messages Scroll Area */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesList}
          contentContainerStyle={[
            styles.messagesContent,
            { paddingHorizontal: horizontalPadding },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >

          {/* Render Chat Messages */}
          {messages.map((item) => {
            const isUser = item.sender === 'user';
            const bubbleBg = isUser
              ? '#DC2626'
              : isDark
              ? '#1F2937'
              : '#FFFFFF';
            const textColor = isUser
              ? '#FFFFFF'
              : isDark
              ? '#F9FAFB'
              : '#111827';
            const timeColor = isUser
              ? 'rgba(255, 255, 255, 0.75)'
              : isDark
              ? '#9CA3AF'
              : '#9CA3AF';

            return (
              <View
                key={item.id}
                style={[
                  styles.messageRow,
                  {
                    justifyContent: isUser ? 'flex-end' : 'flex-start',
                    alignItems: isUser ? 'flex-end' : 'flex-start',
                  },
                ]}
              >
                <View
                  style={[
                    styles.messageBubble,
                    {
                      backgroundColor: bubbleBg,
                      borderColor: isUser
                        ? '#DC2626'
                        : isDark
                        ? '#374151'
                        : '#E5E7EB',
                      borderBottomRightRadius: isUser ? 2 : 14,
                      borderBottomLeftRadius: isUser ? 14 : 2,
                    },
                  ]}
                >
                  <AppText
                    variant="bodyMedium"
                    color={textColor}
                    align={isUrduText(item.text) ? 'right' : 'left'}
                    style={{
                      lineHeight: 21,
                      fontSize: 14.5,
                      textAlign: isUrduText(item.text) ? 'right' : 'left',
                    }}
                  >
                    {item.text}
                  </AppText>

                  {/* Action Button inside AI message without icon */}
                  {item.action && (
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => handleActionPress(item.action)}
                      style={[
                        styles.msgActionBtn,
                        {
                          backgroundColor: isDark ? '#374151' : '#F3F4F6',
                          borderColor: isDark ? '#4B5563' : '#E5E7EB',
                        },
                      ]}
                    >
                      <AppText
                        variant="caption"
                        weight="bold"
                        color={isDark ? '#FFFFFF' : '#111827'}
                        style={{ fontSize: 12.5 }}
                      >
                        {item.action.label}
                      </AppText>
                    </TouchableOpacity>
                  )}

                  <AppText
                    variant="caption"
                    color={timeColor}
                    style={{
                      marginTop: 4,
                      fontSize: 10.5,
                      alignSelf: isUser ? 'flex-end' : 'flex-start',
                    }}
                  >
                    {item.time}
                  </AppText>
                </View>
              </View>
            );
          })}

          {/* AI Typing Indicator without icon */}
          {isTyping && (
            <View style={[styles.messageRow, { justifyContent: 'flex-start', alignItems: 'flex-start' }]}>
              <View
                style={[
                  styles.messageBubble,
                  {
                    backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                    borderColor: isDark ? '#374151' : '#E5E7EB',
                    paddingVertical: 10,
                  },
                ]}
              >
                <AppText
                  variant="caption"
                  weight="medium"
                  color={isDark ? '#9CA3AF' : '#6B7280'}
                  style={{ fontStyle: 'italic' }}
                >
                  {isUrdu ? 'سازگار AI جواب لکھ رہا ہے...' : 'Sazgar AI is typing...'}
                </AppText>
              </View>
            </View>
          )}

          {/* Quick Suggestions Section - Only shown first time before conversation starts */}
          {showSuggestions && (
            <View style={[styles.quickSuggestionsSection, { alignItems: 'flex-end' }]}>
              <AppText
                variant="caption"
                weight="bold"
                color={isDark ? '#9CA3AF' : '#6B7280'}
                style={{
                  marginBottom: 8,
                  textAlign: 'right',
                  alignSelf: 'flex-end',
                  textTransform: 'uppercase',
                  letterSpacing: 0.6,
                  fontSize: 11,
                }}
              >
                {isUrdu ? 'فوری عمومی سوالات' : 'QUICK SUGGESTIONS'}
              </AppText>

              <View style={[styles.chipsWrap, { justifyContent: 'flex-end' }]}>
                {quickSuggestions.map((suggestion, index) => (
                  <TouchableOpacity
                    key={`chip_${index}`}
                    activeOpacity={0.7}
                    onPress={() => handleSendMessage(suggestion)}
                    style={[
                      styles.suggestionChip,
                      {
                        backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                        borderColor: isDark ? '#374151' : '#E5E7EB',
                      },
                    ]}
                  >
                    <AppText
                      variant="caption"
                      weight="medium"
                      color={isDark ? '#E5E7EB' : '#374151'}
                      style={{ fontSize: 12 }}
                    >
                      {suggestion}
                    </AppText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </ScrollView>

        {/* Bottom Chat Input Bar */}
        <View
          style={[
            styles.inputBar,
            {
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              borderTopColor: isDark ? '#374151' : '#E5E7EB',
              paddingBottom: Math.max(insets.bottom, 12),
              paddingHorizontal: horizontalPadding,
              flexDirection: 'row',
            },
          ]}
        >
          <TextInput
            value={inputText}
            onChangeText={setInputText}
            placeholder={isUrdu ? 'اپنا سوال یا مسئلہ یہاں لکھیں...' : 'Type your question here...'}
            placeholderTextColor={isDark ? '#6B7280' : '#9CA3AF'}
            returnKeyType="send"
            onSubmitEditing={() => handleSendMessage()}
            style={[
              styles.textInput,
              {
                backgroundColor: isDark ? '#374151' : '#F3F4F6',
                color: isDark ? '#FFFFFF' : '#111827',
                textAlign: isUrdu
                  ? (inputText && !isUrduText(inputText) ? 'left' : 'right')
                  : (isUrduText(inputText) ? 'right' : 'left'),
                fontFamily: fontFamilies.regular,
              },
            ]}
          />

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => handleSendMessage()}
            disabled={!inputText.trim()}
            style={[
              styles.sendButton,
              {
                backgroundColor: inputText.trim() ? '#DC2626' : isDark ? '#4B5563' : '#D1D5DB',
                marginLeft: 8,
              },
            ]}
          >
            <Ionicons name="send" size={17} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
    paddingBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerBtn: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleWrap: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 17,
  },
  onlineStatusRow: {
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#10B981',
  },
  chatWrapper: {
    flex: 1,
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    paddingTop: 12,
    paddingBottom: 20,
  },
  aiInfoPillContainer: {
    alignItems: 'center',
    marginBottom: 14,
  },
  aiInfoPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  messageRow: {
    marginBottom: 12,
    alignItems: 'flex-end',
  },
  aiAvatarCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    marginBottom: 4,
  },
  messageBubble: {
    maxWidth: '82%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  msgActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
  },
  quickSuggestionsSection: {
    marginTop: 18,
    marginBottom: 8,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: 8,
  },
  suggestionChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  inputBar: {
    paddingTop: 10,
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  textInput: {
    flex: 1,
    height: 44,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 14.5,
    fontFamily: fontFamilies.regular,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default HelpCenterScreen;
