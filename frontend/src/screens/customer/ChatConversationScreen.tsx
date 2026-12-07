import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  TextInput,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  useAudioRecorder,
  RecordingPresets,
  setAudioModeAsync,
  requestRecordingPermissionsAsync,
  createAudioPlayer,
} from 'expo-audio';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';
import { fontFamilies } from '../../theme/typography';
import { playNotificationSound } from '../../utils/soundHelper';

const isUrduText = (str?: string) => Boolean(str && /[\u0600-\u06FF]/.test(str));

export interface ChatMessage {
  id: string;
  sender: 'customer' | 'worker';
  text?: string;
  type?: 'text' | 'voice';
  voiceDuration?: string;
  audioUri?: string;
  timestamp: string;
  status: 'failed' | 'pending' | 'sent' | 'delivered' | 'seen';
}

export interface ChatConversationScreenProps {
  chat: {
    id: string;
    workerName: string;
    workerNameUr: string;
    jobTitle: string;
    jobTitleUr: string;
    jobStatusLabel?: string;
    jobStatusLabelUr?: string;
    avatar: any;
    isOnline?: boolean;
    isReadOnly?: boolean;
    messages: ChatMessage[];
  };
  onBack: () => void;
  onSendMessage?: (chatId: string, message: ChatMessage) => void;
}

export const ChatConversationScreen: React.FC<ChatConversationScreenProps> = ({
  chat,
  onBack,
  onSendMessage,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const isReadOnly = Boolean(chat.isReadOnly);

  // Native & Web audio recorder from expo-audio
  const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);

  const [messages, setMessages] = useState<ChatMessage[]>(chat.messages);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);

  // Dynamic live waveform bars (15 frequency bars)
  const [waveHeights, setWaveHeights] = useState<number[]>([
    6, 12, 18, 10, 16, 22, 14, 20, 16, 24, 12, 18, 14, 20, 8,
  ]);

  const scrollViewRef = useRef<any>(null);
  const recordingTimerRef = useRef<any>(null);
  const waveIntervalRef = useRef<any>(null);
  const animationFrameRef = useRef<any>(null);

  // References for playback and web fallback recording
  const currentPlayerRef = useRef<any>(null);
  const currentAudioElementRef = useRef<any>(null);
  const mediaStreamRef = useRef<any>(null);
  const audioContextRef = useRef<any>(null);
  const analyserRef = useRef<any>(null);
  const mediaRecorderRef = useRef<any>(null);
  const audioChunksRef = useRef<any[]>([]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      cleanupRecording();
      if (currentPlayerRef.current) {
        try {
          currentPlayerRef.current.pause();
        } catch (_) {}
      }
      if (currentAudioElementRef.current) {
        try {
          currentAudioElementRef.current.pause();
        } catch (_) {}
      }
    };
  }, []);

  const cleanupRecording = () => {
    if (waveIntervalRef.current) {
      clearInterval(waveIntervalRef.current);
      waveIntervalRef.current = null;
    }
    if (animationFrameRef.current) {
      if (typeof cancelAnimationFrame !== 'undefined') {
        cancelAnimationFrame(animationFrameRef.current);
      }
      animationFrameRef.current = null;
    }
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch (_) {}
    }
    if (mediaStreamRef.current) {
      try {
        mediaStreamRef.current.getTracks().forEach((track: any) => track.stop());
      } catch (_) {}
      mediaStreamRef.current = null;
    }
    if (audioContextRef.current) {
      try {
        audioContextRef.current.close();
      } catch (_) {}
      audioContextRef.current = null;
    }
    analyserRef.current = null;
  };

  // Recording counter timer
  useEffect(() => {
    if (isRecording) {
      setRecordSeconds(0);
      recordingTimerRef.current = setInterval(() => {
        setRecordSeconds((s) => s + 1);
      }, 1000);
    } else {
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
        recordingTimerRef.current = null;
      }
    }
    return () => {
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
      }
    };
  }, [isRecording]);

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins}:${remaining < 10 ? '0' : ''}${remaining}`;
  };

  // Send standard text message
  const handleSendTextMessage = () => {
    const text = inputText.trim();
    if (!text || isReadOnly) return;

    // Initially status is 'sent' (single gray tick - sent from phone, waiting if worker net is off)
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'customer',
      type: 'text',
      text,
      timestamp: 'Just now',
      status: 'sent',
    };

    setMessages((prev) => [...prev, newMsg]);
    onSendMessage?.(chat.id, newMsg);
    setInputText('');

    // Step 1: After 2 seconds, message is delivered to worker (double gray tick)
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === newMsg.id ? { ...m, status: 'delivered' } : m))
      );
    }, 2000);

    // Step 2: After 4 seconds, worker sees the message (double blue tick)
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === newMsg.id ? { ...m, status: 'seen' } : m))
      );
    }, 4000);

    // Step 3: At 5.5 seconds, worker replies -> Notification sound plays ONLY on message receive!
    setTimeout(() => {
      const workerReply: ChatMessage = {
        id: `reply-${Date.now()}`,
        sender: 'worker',
        type: 'text',
        text: isUrdu
          ? 'جی بالکل، میں دیکھ رہا ہوں۔'
          : 'Got it, working on it now.',
        timestamp: 'Just now',
        status: 'seen',
      };
      setMessages((prev) => [...prev, workerReply]);
      playNotificationSound();
    }, 5500);

    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  // Start real-time audio recording via expo-audio (Android/iOS) + Web fallback
  const handleStartRecording = async () => {
    if (isReadOnly) return;

    try {
      const perm = await requestRecordingPermissionsAsync();
      if (!perm.granted) {
        console.log('Recording permission not granted');
        return;
      }

      // Configure audio mode for microphone recording
      await setAudioModeAsync({
        allowsRecording: true,
        playsInSilentMode: true,
      });

      // Prepare & start native recording
      await audioRecorder.prepareToRecordAsync();
      audioRecorder.record();
    } catch (err) {
      console.log('expo-audio native record start error, will attempt web/fallback:', err);
    }

    setIsRecording(true);
    setRecordSeconds(0);
    audioChunksRef.current = [];

    // Web MediaRecorder & Web Audio Analyser if running on web browser
    if (
      Platform.OS === 'web' &&
      typeof navigator !== 'undefined' &&
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === 'function'
    ) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;

        const AudioCtx =
          (window as any).AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          audioContextRef.current = ctx;
          const source = ctx.createMediaStreamSource(stream);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 64;
          source.connect(analyser);
          analyserRef.current = analyser;

          const dataArray = new Uint8Array(analyser.frequencyBinCount);

          const sampleFrequencies = () => {
            if (!analyserRef.current) return;
            analyserRef.current.getByteFrequencyData(dataArray);

            const newHeights: number[] = [];
            for (let i = 0; i < 15; i++) {
              const binVal = dataArray[i * 2] || 0;
              const height = Math.max(5, Math.min(26, Math.round((binVal / 255) * 24) + 5));
              newHeights.push(height);
            }
            setWaveHeights(newHeights);

            if (typeof requestAnimationFrame !== 'undefined') {
              animationFrameRef.current = requestAnimationFrame(sampleFrequencies);
            }
          };

          animationFrameRef.current = requestAnimationFrame(sampleFrequencies);
        }

        if (typeof MediaRecorder !== 'undefined') {
          const recorder = new MediaRecorder(stream);
          mediaRecorderRef.current = recorder;
          recorder.ondataavailable = (event) => {
            if (event.data && event.data.size > 0) {
              audioChunksRef.current.push(event.data);
            }
          };
          recorder.start(100);
        }
      } catch (err) {
        console.log('Web audio stream fallback notice:', err);
      }
    }

    // Dynamic wave animation for mobile / general recording
    waveIntervalRef.current = setInterval(() => {
      setWaveHeights(
        Array.from({ length: 15 }, () => Math.floor(Math.random() * 20) + 6)
      );
    }, 90);
  };

  // Cancel recording and discard
  const handleCancelRecording = async () => {
    try {
      await audioRecorder.stop();
    } catch (_) {}
    try {
      await setAudioModeAsync({ allowsRecording: false });
    } catch (_) {}
    cleanupRecording();
    setIsRecording(false);
    setRecordSeconds(0);
    audioChunksRef.current = [];
  };

  // Finish and send the voice note
  const handleSendVoiceNote = async () => {
    if (isReadOnly) return;
    const durationStr = formatTimer(Math.max(recordSeconds, 1));

    let finalRecordedUri: string | undefined = undefined;

    // Stop native audio recorder
    try {
      await audioRecorder.stop();
      finalRecordedUri = audioRecorder.uri || undefined;
    } catch (err) {
      console.log('Error stopping native audio recorder:', err);
    }

    try {
      await setAudioModeAsync({ allowsRecording: false });
    } catch (_) {}

    // If web browser blob is available and native URI isn't
    if (!finalRecordedUri && audioChunksRef.current.length > 0 && typeof Blob !== 'undefined') {
      try {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        finalRecordedUri = URL.createObjectURL(audioBlob);
      } catch (_) {}
    }

    cleanupRecording();
    setIsRecording(false);
    setRecordSeconds(0);

    const voiceMsg: ChatMessage = {
      id: `voice-${Date.now()}`,
      sender: 'customer',
      type: 'voice',
      voiceDuration: durationStr,
      audioUri: finalRecordedUri,
      timestamp: 'Just now',
      status: 'sent', // Single gray tick initially (sent, not yet delivered)
    };

    setMessages((prev) => [...prev, voiceMsg]);
    onSendMessage?.(chat.id, voiceMsg);

    // Delivered after 2.5s (double gray tick)
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === voiceMsg.id ? { ...m, status: 'delivered' } : m))
      );
    }, 2500);

    // Seen after 4.5s (double blue tick)
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === voiceMsg.id ? { ...m, status: 'seen' } : m))
      );
    }, 4500);

    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  // Retry sending failed message
  const handleRetryMessage = (id: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: 'sent' } : m))
    );
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status: 'delivered' } : m))
      );
    }, 2000);
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status: 'seen' } : m))
      );
    }, 4000);
  };

  // Play / Pause voice note
  const togglePlayVoice = (id: string, audioUri?: string) => {
    if (playingVoiceId === id) {
      if (currentPlayerRef.current) {
        try {
          currentPlayerRef.current.pause();
        } catch (_) {}
      }
      if (currentAudioElementRef.current) {
        try {
          currentAudioElementRef.current.pause();
        } catch (_) {}
      }
      setPlayingVoiceId(null);
    } else {
      if (currentPlayerRef.current) {
        try {
          currentPlayerRef.current.pause();
        } catch (_) {}
      }
      if (currentAudioElementRef.current) {
        try {
          currentAudioElementRef.current.pause();
        } catch (_) {}
      }

      setPlayingVoiceId(id);

      if (audioUri) {
        // Native playback via expo-audio
        if (Platform.OS !== 'web') {
          try {
            const player = createAudioPlayer(audioUri);
            currentPlayerRef.current = player;
            player.play();
            player.addListener('playbackStatusUpdate', (status: any) => {
              if (
                status &&
                !status.playing &&
                status.currentTime >= (status.duration - 0.2 || 0.5)
              ) {
                setPlayingVoiceId(null);
              }
            });
            return;
          } catch (e) {
            console.log('expo-audio native playback error:', e);
          }
        } else if (typeof Audio !== 'undefined') {
          try {
            const audio = new Audio(audioUri);
            currentAudioElementRef.current = audio;
            audio.onended = () => {
              setPlayingVoiceId(null);
            };
            audio.onerror = () => {
              setPlayingVoiceId(null);
            };
            audio.play();
            return;
          } catch (_) {}
        }
      }

      // Fallback timer if audio playback is simulated
      setTimeout(() => {
        setPlayingVoiceId(null);
      }, 3500);
    }
  };

  const hasTypedText = inputText.trim().length > 0;

  return (
    <KeyboardAvoidingView
      style={[
        styles.container,
        { backgroundColor: isDark ? '#111827' : '#F9FAFB' },
      ]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Top Header - Always standard LTR: Back Arrow on left, Worker Info (Name + Online/Offline ONLY) in center */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + (Platform.OS === 'ios' ? 8 : 12),
            backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
            borderBottomColor: isDark ? '#374151' : '#E5E7EB',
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
            name="arrow-back"
            size={24}
            color={isDark ? '#FFFFFF' : '#111827'}
          />
        </TouchableOpacity>

        {/* Worker Info in Middle: Upper Worker Name; Underneath ONLY Online or Offline when active (NOT in Chat History) */}
        <View style={styles.headerCenterInfo}>
          <View style={styles.headerAvatarContainer}>
            <Image source={chat.avatar} style={styles.headerAvatar} />
            {!isReadOnly && chat.isOnline !== false && <View style={styles.headerOnlineBadge} />}
          </View>
          <View style={styles.headerTextWrap}>
            <AppText
              variant="bodyLarge"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              numberOfLines={1}
              style={{ fontSize: 16 }}
            >
              {isUrdu ? chat.workerNameUr : chat.workerName}
            </AppText>
            {/* ONLY Online / Offline status underneath for active chat; do NOT show in Chat History */}
            {!isReadOnly && (
              <View style={styles.headerStatusRow}>
                <View
                  style={[
                    styles.statusDot,
                    {
                      backgroundColor:
                        chat.isOnline !== false ? '#10B981' : '#9CA3AF',
                    },
                  ]}
                />
                <AppText
                  variant="caption"
                  color={chat.isOnline !== false ? '#10B981' : '#9CA3AF'}
                  weight="medium"
                  style={{ fontSize: 12, marginLeft: 4 }}
                >
                  {chat.isOnline !== false
                    ? isUrdu
                      ? 'آن لائن'
                      : 'Online'
                    : isUrdu
                    ? 'آف لائن'
                    : 'Offline'}
                </AppText>
              </View>
            )}
          </View>
        </View>

        {/* Right placeholder to balance back button */}
        <View style={{ width: 38 }} />
      </View>

      {/* Messages Scroll Area - Always LTR layout */}
      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={[
          styles.messagesContainer,
          { paddingBottom: isReadOnly ? insets.bottom + 65 : 20 },
        ]}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() =>
          scrollViewRef.current?.scrollToEnd({ animated: false })
        }
      >
        {messages.map((m) => {
          const isMe = m.sender === 'customer';
          const isVoice = m.type === 'voice';
          const isPlaying = playingVoiceId === m.id;

          return (
            <View
              key={m.id}
              style={[
                styles.bubbleRow,
                isMe ? styles.bubbleRowRight : styles.bubbleRowLeft,
              ]}
            >
              <View
                style={[
                  styles.bubbleCard,
                  isMe
                    ? styles.bubbleMe
                    : [
                        styles.bubbleOther,
                        {
                          backgroundColor: isDark ? '#374151' : '#FFFFFF',
                          borderColor: isDark ? '#4B5563' : '#E5E7EB',
                        },
                      ],
                ]}
              >
                {isVoice ? (
                  /* Voice Note Bubble */
                  <View style={styles.voiceNoteWrap}>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => togglePlayVoice(m.id, m.audioUri)}
                      style={[
                        styles.voicePlayBtn,
                        {
                          backgroundColor: isMe ? '#FFFFFF' : '#DC2626',
                        },
                      ]}
                    >
                      <Ionicons
                        name={isPlaying ? 'pause' : 'play'}
                        size={16}
                        color={isMe ? '#DC2626' : '#FFFFFF'}
                        style={{ marginLeft: isPlaying ? 0 : 2 }}
                      />
                    </TouchableOpacity>

                    {/* Waveform Visualizer */}
                    <View style={styles.voiceWaveform}>
                      {[35, 60, 40, 85, 70, 50, 95, 65, 45, 80, 55, 30].map(
                        (h, idx) => (
                          <View
                            key={idx}
                            style={[
                              styles.waveBar,
                              {
                                height: (h / 100) * 22,
                                backgroundColor: isMe
                                  ? isPlaying
                                    ? '#FFFFFF'
                                    : 'rgba(255, 255, 255, 0.65)'
                                  : isPlaying
                                  ? '#DC2626'
                                  : isDark
                                  ? '#9CA3AF'
                                  : '#D1D5DB',
                              },
                            ]}
                          />
                        )
                      )}
                    </View>

                    <AppText
                      variant="caption"
                      weight="bold"
                      color={
                        isMe
                          ? '#FFFFFF'
                          : isDark
                          ? '#D1D5DB'
                          : '#4B5563'
                      }
                      style={{ fontSize: 11, marginLeft: 6 }}
                    >
                      {m.voiceDuration || '0:05'}
                    </AppText>
                  </View>
                ) : (
                  /* Text Message Bubble */
                  <AppText
                    variant="bodyMedium"
                    color={
                      isMe
                        ? '#FFFFFF'
                        : isDark
                        ? '#FFFFFF'
                        : '#111827'
                    }
                    align={isUrduText(m.text) ? 'right' : 'left'}
                    style={{
                      fontSize: 14.5,
                      lineHeight: 20,
                      textAlign: isUrduText(m.text) ? 'right' : 'left',
                    }}
                  >
                    {m.text}
                  </AppText>
                )}

                {/* Timestamp & Delivery Ticks / Retry Click Row */}
                <View style={styles.bubbleFooter}>
                  <AppText
                    variant="caption"
                    color={
                      isMe
                        ? 'rgba(255, 255, 255, 0.75)'
                        : isDark
                        ? '#9CA3AF'
                        : '#9CA3AF'
                    }
                    style={{ fontSize: 10.5 }}
                  >
                    {m.timestamp}
                  </AppText>

                  {/* Delivery Status Indicator:
                      1. Failed / Not sent: Clickable retry button
                      2. Sent from user, worker net off: Single gray tick
                      3. Delivered: Double gray ticks
                      4. Seen: Double blue ticks
                  */}
                  {isMe && (
                    <View style={styles.statusTickWrap}>
                      {m.status === 'failed' ? (
                        <TouchableOpacity
                          activeOpacity={0.7}
                          onPress={() => handleRetryMessage(m.id)}
                          style={styles.retryBtn}
                        >
                          <Ionicons name="alert-circle" size={13} color="#FEF08A" />
                          <AppText
                            variant="caption"
                            weight="bold"
                            color="#FEF08A"
                            style={{ fontSize: 10, marginLeft: 2 }}
                          >
                            {isUrdu ? 'دوبارہ' : 'Retry'}
                          </AppText>
                        </TouchableOpacity>
                      ) : m.status === 'sent' ? (
                        // Single gray tick (sent from phone, waiting if worker net is off)
                        <Ionicons
                          name="checkmark"
                          size={14}
                          color="rgba(255, 255, 255, 0.75)"
                          style={{ marginLeft: 3 }}
                        />
                      ) : m.status === 'delivered' ? (
                        // Double gray tick (delivered to worker device)
                        <Ionicons
                          name="checkmark-done"
                          size={15}
                          color="rgba(255, 255, 255, 0.75)"
                          style={{ marginLeft: 3 }}
                        />
                      ) : (
                        // Double blue tick (seen by worker)
                        <Ionicons
                          name="checkmark-done"
                          size={15}
                          color="#60A5FA"
                          style={{ marginLeft: 3 }}
                        />
                      )}
                    </View>
                  )}
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Bottom Bar: Read-Only notice if from Chat History, OR Interactive Voice/Text Input */}
      {isReadOnly ? (
        <View
          style={[
            styles.readOnlyNoticeBar,
            {
              paddingBottom: Math.max(insets.bottom, 16),
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              borderTopColor: isDark ? '#374151' : '#E5E7EB',
            },
          ]}
        >
          <Ionicons
            name="lock-closed"
            size={16}
            color={isDark ? '#9CA3AF' : '#6B7280'}
          />
          <AppText
            variant="bodyMedium"
            weight="medium"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={{ marginLeft: 8 }}
          >
            {isUrdu
              ? 'یہ جاب مکمل ہو چکی ہے۔ چیٹ صرف پڑھنے کے لیے ہے'
              : 'This job is completed. Chat history is read-only.'}
          </AppText>
        </View>
      ) : (
        <View
          style={[
            styles.inputBar,
            {
              paddingBottom: Math.max(insets.bottom, 12),
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              borderTopColor: isDark ? '#374151' : '#E5E7EB',
            },
          ]}
        >
          {isRecording ? (
            /* Live Recording Row: Bold stroked Trash Button + Real-time Audio Waves + Timer + Send Button */
            <View style={styles.recordingRow}>
              {/* Cancel Button with bold stroke border + cache-trash.png */}
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handleCancelRecording}
                style={styles.trashBtn}
              >
                <Image
                  source={require('../../../assets/icons/cache-trash.png')}
                  style={styles.trashIconImg}
                  resizeMode="contain"
                />
              </TouchableOpacity>

              {/* Dynamic Live Voice Waveform & Timer */}
              <View style={styles.waveVisualizerWrap}>
                <View style={styles.liveWavesRow}>
                  {waveHeights.map((h, i) => (
                    <View
                      key={i}
                      style={[
                        styles.liveWaveLine,
                        {
                          height: h,
                          backgroundColor: '#DC2626',
                        },
                      ]}
                    />
                  ))}
                </View>

                <AppText
                  variant="bodyMedium"
                  weight="bold"
                  color="#DC2626"
                  style={{ marginLeft: 10, minWidth: 38 }}
                >
                  {formatTimer(recordSeconds)}
                </AppText>
              </View>

              {/* Send Voice Note Button */}
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={handleSendVoiceNote}
                style={styles.sendRecordBtn}
              >
                <Ionicons name="arrow-up" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          ) : (
            /* Normal Typing Row: Field on LEFT (reduced border radius), Red Box + White Mic / Send on RIGHT */
            <View style={styles.normalInputRow}>
              {/* Input field on LEFT with reduced border radius */}
              <TextInput
                value={inputText}
                onChangeText={setInputText}
                placeholder={isUrdu ? 'میسج ٹائپ کریں...' : 'Type a message...'}
                placeholderTextColor={isDark ? '#9CA3AF' : '#9CA3AF'}
                multiline
                style={[
                  styles.textInputField,
                  {
                    color: isDark ? '#FFFFFF' : '#111827',
                    backgroundColor: isDark ? '#374151' : '#F3F4F6',
                    fontFamily: fontFamilies.regular,
                    textAlign: isUrdu
                      ? (inputText && !isUrduText(inputText) ? 'left' : 'right')
                      : (isUrduText(inputText) ? 'right' : 'left'),
                  },
                ]}
              />

              {/* Right Button: Send if typed, Red Box + White Mic if empty */}
              {hasTypedText ? (
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => handleSendTextMessage()}
                  style={styles.sendBtn}
                >
                  <Ionicons name="send" size={18} color="#FFFFFF" />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={handleStartRecording}
                  style={styles.roundMicBtn}
                >
                  <Image
                    source={require('../../../assets/icons/chat-mic.png')}
                    style={styles.roundMicImg}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      )}
    </KeyboardAvoidingView>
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
    flexDirection: 'row',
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
  headerCenterInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 10,
  },
  headerAvatarContainer: {
    position: 'relative',
    marginRight: 10,
  },
  headerAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F3F4F6',
  },
  headerOnlineBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  headerTextWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  headerStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  messagesContainer: {
    padding: 16,
  },
  bubbleRow: {
    marginBottom: 10,
    width: '100%',
    flexDirection: 'row',
  },
  bubbleRowRight: {
    justifyContent: 'flex-end',
  },
  bubbleRowLeft: {
    justifyContent: 'flex-start',
  },
  bubbleCard: {
    maxWidth: '82%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
  },
  bubbleMe: {
    backgroundColor: '#DC2626',
    borderBottomRightRadius: 3,
  },
  bubbleOther: {
    borderBottomLeftRadius: 3,
    borderWidth: 1,
  },
  bubbleFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  statusTickWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  retryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 6,
  },
  voiceNoteWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    minWidth: 180,
  },
  voicePlayBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  voiceWaveform: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginLeft: 10,
    flex: 1,
  },
  waveBar: {
    width: 3,
    borderRadius: 2,
  },
  inputBar: {
    paddingHorizontal: 14,
    paddingTop: 8,
    borderTopWidth: 1,
  },
  normalInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  textInputField: {
    flex: 1,
    minHeight: 44,
    maxHeight: 100,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    fontFamily: fontFamilies.regular,
  },
  roundMicBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#DC2626', // Red box
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  roundMicImg: {
    width: 22,
    height: 22,
    tintColor: '#FFFFFF', // White mic icon
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  recordingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 46,
    gap: 10,
  },
  trashBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEF2F2',
    borderWidth: 2,
    borderColor: '#DC2626',
  },
  trashIconImg: {
    width: 22,
    height: 22,
    tintColor: '#DC2626',
  },
  waveVisualizerWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FEF2F2',
    height: 42,
    borderRadius: 21,
    paddingHorizontal: 14,
  },
  liveWavesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    flex: 1,
    height: 26,
  },
  liveWaveLine: {
    width: 3,
    borderRadius: 2,
  },
  sendRecordBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  readOnlyNoticeBar: {
    paddingHorizontal: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ChatConversationScreen;
