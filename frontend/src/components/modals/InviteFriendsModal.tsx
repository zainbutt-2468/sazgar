import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  Modal,
  Linking,
  Platform,
  Animated,
  Easing,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { AppText } from '../ui/Text';
import { useLanguage } from '../../i18n/LanguageContext';
import { useTheme } from '../../theme/ThemeContext';
import { useToast } from '../ui/Toast';

export interface InviteFriendsModalProps {
  visible: boolean;
  onClose: () => void;
}

export const InviteFriendsModal: React.FC<InviteFriendsModalProps> = ({
  visible,
  onClose,
}) => {
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const { showToast } = useToast();
  const isUrdu = language === 'ur';

  const [copied, setCopied] = useState<boolean>(false);
  const [showModal, setShowModal] = useState<boolean>(visible);
  const backdropAnim = useRef(new Animated.Value(0)).current;
  const cardAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setShowModal(true);
      backdropAnim.setValue(0);
      cardAnim.setValue(0);
      Animated.parallel([
        Animated.timing(backdropAnim, {
          toValue: 1,
          duration: 320,
          easing: Easing.out(Easing.quad),
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.timing(cardAnim, {
          toValue: 1,
          duration: 440,
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          useNativeDriver: Platform.OS !== 'web',
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(backdropAnim, {
          toValue: 0,
          duration: 220,
          easing: Easing.in(Easing.quad),
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.timing(cardAnim, {
          toValue: 0,
          duration: 220,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: Platform.OS !== 'web',
        }),
      ]).start(() => {
        setShowModal(false);
      });
    }
  }, [visible]);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(backdropAnim, {
        toValue: 0,
        duration: 220,
        easing: Easing.in(Easing.quad),
        useNativeDriver: Platform.OS !== 'web',
      }),
      Animated.timing(cardAnim, {
        toValue: 0,
        duration: 220,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: Platform.OS !== 'web',
      }),
    ]).start(() => {
      setShowModal(false);
      onClose();
    });
  };

  const backdropOpacity = backdropAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const cardScale = cardAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.86, 1],
  });

  const cardTranslateY = cardAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [42, 0],
  });

  const cardOpacity = cardAnim.interpolate({
    inputRange: [0, 0.6, 1],
    outputRange: [0, 0.9, 1],
  });

  const inviteLink = 'https://sazgar.app';

  const inviteMessageEn = `🌟 Check out Sazgar App - Pakistan's most reliable platform for verified home & office services! Plumbers, electricians, AC technicians and more at your doorstep.\n\n📲 Download Sazgar now: ${inviteLink}`;

  const inviteMessageUr = `🌟 سازگار ایپ جوائن کریں - گھر اور دفتر کے تمام کاموں کے لیے پاکستان کا سب سے قابل اعتماد پلیٹ فارم! تصدیق شدہ پلمبر، الیکٹریشن، اے سی سروس اور دیگر ہنرمند باآسانی حاصل کریں۔\n\n📲 ابھی سازگار ایپ ڈاؤن لوڈ کریں: ${inviteLink}`;

  const fullInvitationText = isUrdu ? inviteMessageUr : inviteMessageEn;

  // Copy full invitation to clipboard
  // Copy full invitation to clipboard (button turns green, no toast)
  const handleCopyInvitation = async () => {
    try {
      if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(fullInvitationText);
      } else {
        await Clipboard.setStringAsync(fullInvitationText);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  // Social Sharing Actions
  const handleShareWhatsApp = async () => {
    const encoded = encodeURIComponent(fullInvitationText);
    const nativeUrl = `whatsapp://send?text=${encoded}`;
    const webUrl = `https://api.whatsapp.com/send?text=${encoded}`;

    try {
      const canOpen = await Linking.canOpenURL(nativeUrl);
      if (canOpen) {
        await Linking.openURL(nativeUrl);
      } else {
        await Linking.openURL(webUrl);
      }
    } catch {
      await Linking.openURL(webUrl);
    }
  };

  const handleShareFacebook = async () => {
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(inviteLink)}&quote=${encodeURIComponent(fullInvitationText)}`;
    try {
      await Linking.openURL(fbUrl);
    } catch {
      showToast({
        type: 'info',
        title: 'Facebook',
        message: isUrdu ? 'فیس بک اوپن نہیں ہو سکی' : 'Could not open Facebook',
      });
    }
  };

  const handleShareTelegram = async () => {
    const tgUrl = `https://t.me/share/url?url=${encodeURIComponent(inviteLink)}&text=${encodeURIComponent(fullInvitationText)}`;
    try {
      await Linking.openURL(tgUrl);
    } catch {
      showToast({
        type: 'info',
        title: 'Telegram',
        message: isUrdu ? 'ٹیلیگرام اوپن نہیں ہو سکی' : 'Could not open Telegram',
      });
    }
  };

  const handleShareInstagram = async () => {
    // Instagram doesn't support prefilled web text share via URL, so copy text first
    await handleCopyInvitation();
    const instaAppUrl = 'instagram://';
    const instaWebUrl = 'https://www.instagram.com/';

    try {
      const canOpen = await Linking.canOpenURL(instaAppUrl);
      if (canOpen) {
        await Linking.openURL(instaAppUrl);
      } else {
        await Linking.openURL(instaWebUrl);
      }
    } catch {
      await Linking.openURL(instaWebUrl);
    }
  };

  if (!showModal) return null;

  return (
    <Modal
      visible={showModal}
      transparent={true}
      animationType="none"
      onRequestClose={handleClose}
      statusBarTranslucent={true}
    >
      <Animated.View
        style={[
          styles.backdrop,
          {
            opacity: backdropOpacity,
          },
        ]}
      >
        {/* Click outside backdrop to close */}
        <TouchableOpacity
          style={StyleSheet.absoluteFill}
          activeOpacity={1}
          onPress={handleClose}
        />

        {/* Modal Card with Smooth Entrance Animation */}
        <Animated.View
          style={[
            styles.modalCard,
            {
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              opacity: cardOpacity,
              transform: [
                { translateY: cardTranslateY },
                { scale: cardScale },
              ],
            },
          ]}
        >
          {/* Top Close Button */}
          <TouchableOpacity
            style={[
              styles.closeBtn,
              isRTL ? { left: 14 } : { right: 14 },
              { backgroundColor: isDark ? '#374151' : '#F3F4F6' },
            ]}
            onPress={handleClose}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <Ionicons name="close" size={20} color={isDark ? '#F3F4F6' : '#374151'} />
          </TouchableOpacity>

          {/* 3D Envelope & Paper Plane Illustration (Transparent PNG) */}
          <View style={styles.illustrationWrap}>
            <Image
              source={require('../../../assets/images/invite-friends-illustration.png')}
              style={styles.illustrationImg}
              resizeMode="contain"
            />
          </View>

          {/* Title & Short Subtitle */}
          <View style={styles.textWrap}>
            <AppText
              variant="h2"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              align="center"
              style={styles.titleText}
            >
              {isUrdu ? 'دوستوں کو سازگار جوائن کروائیں' : 'Invite Friends to Sazgar'}
            </AppText>
            <AppText
              variant="bodySmall"
              weight="regular"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              align="center"
              style={styles.subtitleText}
            >
              {isUrdu
                ? 'اپنے دوستوں کو سازگار ایپ تجویز کریں اور ہوم سروسز آسان بنائیں۔'
                : 'Recommend Sazgar to friends & family for trusted home services.'}
            </AppText>
          </View>

          {/* Social Media Sharing Row */}
          <View style={styles.socialSection}>
            <AppText
              variant="caption"
              weight="semiBold"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              align="center"
              style={styles.shareViaText}
            >
              {isUrdu ? 'سوشل میڈیا پر شیئر کریں' : 'Share via social channels'}
            </AppText>

            <View style={styles.socialButtonsRow}>
              {/* WhatsApp */}
              <TouchableOpacity
                activeOpacity={0.75}
                onPress={handleShareWhatsApp}
                style={styles.socialBtnCol}
              >
                <View style={[styles.socialIconCircle, { backgroundColor: '#25D366' }]}>
                  <Ionicons name="logo-whatsapp" size={24} color="#FFFFFF" />
                </View>
                <AppText
                  variant="caption"
                  weight="medium"
                  color={isDark ? '#E5E7EB' : '#374151'}
                  style={styles.socialLabel}
                >
                  WhatsApp
                </AppText>
              </TouchableOpacity>

              {/* Facebook */}
              <TouchableOpacity
                activeOpacity={0.75}
                onPress={handleShareFacebook}
                style={styles.socialBtnCol}
              >
                <View style={[styles.socialIconCircle, { backgroundColor: '#1877F2' }]}>
                  <Ionicons name="logo-facebook" size={24} color="#FFFFFF" />
                </View>
                <AppText
                  variant="caption"
                  weight="medium"
                  color={isDark ? '#E5E7EB' : '#374151'}
                  style={styles.socialLabel}
                >
                  Facebook
                </AppText>
              </TouchableOpacity>

              {/* Instagram */}
              <TouchableOpacity
                activeOpacity={0.75}
                onPress={handleShareInstagram}
                style={styles.socialBtnCol}
              >
                <View style={[styles.socialIconCircle, { backgroundColor: '#E1306C' }]}>
                  <Ionicons name="logo-instagram" size={24} color="#FFFFFF" />
                </View>
                <AppText
                  variant="caption"
                  weight="medium"
                  color={isDark ? '#E5E7EB' : '#374151'}
                  style={styles.socialLabel}
                >
                  Instagram
                </AppText>
              </TouchableOpacity>

              {/* Telegram */}
              <TouchableOpacity
                activeOpacity={0.75}
                onPress={handleShareTelegram}
                style={styles.socialBtnCol}
              >
                <View style={[styles.socialIconCircle, { backgroundColor: '#0088CC' }]}>
                  <Ionicons name="paper-plane" size={20} color="#FFFFFF" />
                </View>
                <AppText
                  variant="caption"
                  weight="medium"
                  color={isDark ? '#E5E7EB' : '#374151'}
                  style={styles.socialLabel}
                >
                  Telegram
                </AppText>
              </TouchableOpacity>
            </View>
          </View>

          {/* Bottom Primary Action: Copy Full Invitation */}
          <TouchableOpacity
            activeOpacity={0.82}
            onPress={handleCopyInvitation}
            style={[
              styles.copyFullBtn,
              { backgroundColor: copied ? '#10B981' : '#DC2626' },
            ]}
          >
            <Ionicons
              name={copied ? 'checkmark-circle' : 'copy'}
              size={18}
              color="#FFFFFF"
              style={{ marginRight: 8 }}
            />
            <AppText
              variant="bodyLarge"
              weight="bold"
              color="#FFFFFF"
              style={{ fontSize: 15 }}
            >
              {copied
                ? isUrdu
                  ? 'دعوت نامہ کاپی ہو گیا!'
                  : 'Invitation Message Copied!'
                : isUrdu
                ? 'دعوت نامہ کاپی کریں'
                : 'Copy Invitation Message'}
            </AppText>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    zIndex: 999999,
  },
  modalCard: {
    width: '100%',
    maxWidth: 380,
    borderRadius: 24,
    paddingTop: 16,
    paddingBottom: 22,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 25,
    position: 'relative',
  },
  closeBtn: {
    position: 'absolute',
    top: 14,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  illustrationWrap: {
    width: '100%',
    height: 135,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    marginBottom: 6,
  },
  illustrationImg: {
    width: '100%',
    height: '100%',
  },
  textWrap: {
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  titleText: {
    fontSize: 20,
    lineHeight: 25,
    marginBottom: 4,
  },
  subtitleText: {
    fontSize: 12.5,
    lineHeight: 17,
  },
  socialSection: {
    width: '100%',
    marginBottom: 16,
  },
  shareViaText: {
    fontSize: 11,
    marginBottom: 10,
  },
  socialButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
  },
  socialBtnCol: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialIconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 4,
    elevation: 3,
  },
  socialLabel: {
    fontSize: 10.5,
  },
  copyFullBtn: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 4,
  },
});

export default InviteFriendsModal;
