import React, { useState, useMemo } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Modal,
  useWindowDimensions,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { UserProfileData } from '../auth/CompleteProfileScreen';
import { CustomerBottomTabBar } from '../../components/navigation/CustomerBottomTabBar';
import { getLocationNameUrdu } from '../../data/locations';

export interface CustomerProfileScreenProps {
  userProfile?: UserProfileData;
  phoneNumber?: string;
  onBack?: () => void;
  onOpenHome?: () => void;
  onOpenPostJob?: () => void;
  onOpenHelpCenter?: () => void;
  onOpenSettings?: () => void; // Navigates to detailed Profile Settings screen (ProfileScreen)
  onOpenMyJobs?: () => void;
  onOpenReviews?: () => void;
  onOpenChat?: () => void;
  onLogout?: () => void;
}

export const CustomerProfileScreen: React.FC<CustomerProfileScreenProps> = ({
  userProfile,
  phoneNumber = '+92 300 1234567',
  onBack,
  onOpenHome,
  onOpenPostJob,
  onOpenHelpCenter,
  onOpenSettings,
  onOpenMyJobs,
  onOpenReviews,
  onOpenChat,
  onLogout,
}) => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const isUrdu = language === 'ur';

  // Reviews Preview Modal
  const [showReviewsModal, setShowReviewsModal] = useState(false);

  const userName = userProfile?.name || 'Muhammad Ali';
  const userCity = userProfile?.city || 'Lahore';
  const userProvince = userProfile?.province || 'Punjab';

  const locationUrdu = useMemo(
    () => getLocationNameUrdu(userCity, userProvince),
    [userCity, userProvince]
  );
  const displayLocation = isUrdu
    ? `${locationUrdu.cityUrdu}، ${locationUrdu.provinceUrdu}`
    : `${userCity}, ${userProvince}`;

  const avatarSource = userProfile?.avatarUri
    ? { uri: userProfile.avatarUri }
    : require('../../../assets/icons/customer.png');

  // Customer demo reviews
  const sampleReviews = [
    {
      id: '1',
      workerName: 'Rashid Khan (Electrician)',
      rating: 5,
      date: '2 days ago',
      comment: isUrdu
        ? 'بہترین کسٹمر، کام کی مکمل وضاحت کی اور وقت پر ادائیگی کی۔'
        : 'Great client, clear instructions and quick payment.',
    },
    {
      id: '2',
      workerName: 'Tariq Mehmood (Plumber)',
      rating: 5,
      date: '1 week ago',
      comment: isUrdu
        ? 'بہت مہربان اور اچھے اخلاق کے مالک ہیں۔'
        : 'Very polite, cooperative and respectful person.',
    },
    {
      id: '3',
      workerName: 'Imran Ashraf (Carpenter)',
      rating: 4.5,
      date: '2 weeks ago',
      comment: isUrdu
        ? 'بروقت رابطہ اور اچھا تعاون۔'
        : 'Good communication and smooth job completion.',
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#111827' : '#F9FAFB' }]}>
      {/* Top App Bar with Back, Centered Title & Settings Gear Button */}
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
        ) : (
          <View style={{ width: 40 }} />
        )}

        <AppText
          variant="h3"
          weight="bold"
          color={isDark ? '#FFFFFF' : '#111827'}
          numberOfLines={1}
          align="center"
          style={styles.headerTitle}
        >
          {isUrdu ? 'میری پروفائل' : 'My Profile'}
        </AppText>

        {/* Top Right: Settings Button -> Navigates to Detailed Profile Settings */}
        <TouchableOpacity
          activeOpacity={0.65}
          onPress={() => onOpenSettings?.()}
          style={styles.headerBtn}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Ionicons
            name="settings-outline"
            size={22}
            color={isDark ? '#FFFFFF' : '#111827'}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 40 },
        ]}
      >
        {/* Upper Profile Card (Exact Home Page Red Greeting Card) */}
        <View style={styles.cardWrapper}>
          <View style={styles.greetingRedBox}>
            {/* Subtle decorative background circle */}
            <View style={styles.redBoxDecorCircle} />

            {/* Left Column: Avatar */}
            <View style={[styles.avatarWrap, { marginRight: 14 }]}>
              <Image source={avatarSource} style={styles.avatarImg} resizeMode="cover" />
              <View style={styles.onlineBadge} />
            </View>

            {/* Right Column: Name -> Location -> Rating */}
            <View style={[styles.headerTextWrap, { alignItems: 'flex-start' }]}>
              <AppText
                variant="h2"
                weight="bold"
                color="#FFFFFF"
                numberOfLines={1}
                align="left"
                style={[styles.userNameText, { textAlign: 'left' }]}
              >
                {userName}
              </AppText>
              <View style={[styles.locationRow, { flexDirection: 'row', alignItems: 'center' }]}>
                <Image
                  source={require('../../../assets/icons/city-pin.png')}
                  style={{ width: 13, height: 13, tintColor: '#FFFFFF', resizeMode: 'contain' }}
                />
                <AppText
                  variant="caption"
                  weight="medium"
                  color="#FFFFFF"
                  align="left"
                  style={[styles.locationText, { marginLeft: 4, textAlign: 'left' }]}
                >
                  {displayLocation}
                </AppText>
              </View>
              <View style={[styles.ratingRowUnderLocation, { flexDirection: 'row', alignItems: 'center' }]}>
                <Ionicons name="star" size={12} color="#FBBF24" />
                <AppText variant="caption" weight="bold" color="#FFFFFF" align="left" style={[styles.ratingScore, { textAlign: 'left' }]}>
                  4.8
                </AppText>
                <AppText
                  variant="caption"
                  weight="medium"
                  color="rgba(255, 255, 255, 0.88)"
                  align="left"
                  style={[styles.jobsCount, { textAlign: 'left' }]}
                >
                  (32)
                </AppText>
              </View>
            </View>
          </View>
        </View>

        {/* 3 Stat Cards Row (Rating | Completed | Active) */}
        <View style={styles.statsRow}>
          {/* Card 1: Rating */}
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => {
              if (onOpenReviews) onOpenReviews();
              else setShowReviewsModal(true);
            }}
            style={[
              styles.statCard,
              {
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                borderColor: isDark ? '#374151' : '#F3F4F6',
              },
            ]}
          >
            <View style={styles.statIconWrap}>
              <Image
                source={require('../../../assets/icons/profile-star.png')}
                style={{ width: 22, height: 22, tintColor: '#DC2626' }}
                resizeMode="contain"
              />
            </View>
            <AppText
              variant="h3"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              style={styles.statValue}
            >
              4.8
            </AppText>
            <AppText
              variant="caption"
              weight="medium"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              style={styles.statLabel}
            >
              {isUrdu ? 'ریٹنگ' : 'Rating'}
            </AppText>
          </TouchableOpacity>

          {/* Card 2: Completed Jobs (Short label without truncation) */}
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => onOpenMyJobs?.()}
            style={[
              styles.statCard,
              {
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                borderColor: isDark ? '#374151' : '#F3F4F6',
              },
            ]}
          >
            <View style={styles.statIconWrap}>
              <Image
                source={require('../../../assets/icons/profile-completed.png')}
                style={{ width: 22, height: 22, tintColor: '#DC2626' }}
                resizeMode="contain"
              />
            </View>
            <AppText
              variant="h3"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              style={styles.statValue}
            >
              24
            </AppText>
            <AppText
              variant="caption"
              weight="medium"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              style={styles.statLabel}
            >
              {isUrdu ? 'مکمل جابز' : 'Completed'}
            </AppText>
          </TouchableOpacity>

          {/* Card 3: Active Jobs */}
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => onOpenMyJobs?.()}
            style={[
              styles.statCard,
              {
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                borderColor: isDark ? '#374151' : '#F3F4F6',
              },
            ]}
          >
            <View style={styles.statIconWrap}>
              <Image
                source={require('../../../assets/icons/profile-briefcase.png')}
                style={{ width: 22, height: 22, tintColor: '#DC2626' }}
                resizeMode="contain"
              />
            </View>
            <AppText
              variant="h3"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              style={styles.statValue}
            >
              8
            </AppText>
            <AppText
              variant="caption"
              weight="medium"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              style={styles.statLabel}
            >
              {isUrdu ? 'فعال جابز' : 'Active'}
            </AppText>
          </TouchableOpacity>
        </View>

        {/* Navigation Options List (My Jobs, Reviews) */}
        <View
          style={[
            styles.navGroup,
            {
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              borderColor: isDark ? '#374151' : '#F3F4F6',
            },
          ]}
        >
          {/* Navigation Item 1: My Jobs */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => onOpenMyJobs?.()}
            style={[
              styles.navItem,
              {
                borderBottomColor: isDark ? '#374151' : '#F3F4F6',
                flexDirection: isRTL ? 'row-reverse' : 'row',
              },
            ]}
          >
            <View style={[styles.navTextCol, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
              <AppText variant="bodyLarge" weight="bold" color={isDark ? '#FFFFFF' : '#111827'}>
                {isUrdu ? 'میری جابز' : 'My Jobs'}
              </AppText>
              <AppText variant="caption" color={isDark ? '#9CA3AF' : '#6B7280'}>
                {isUrdu ? 'تمام فعال اور مکمل شدہ جابز دیکھیں' : 'View active & completed jobs'}
              </AppText>
            </View>
            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={18}
              color={isDark ? '#9CA3AF' : '#9CA3AF'}
            />
          </TouchableOpacity>

          {/* Navigation Item 2: Reviews & Ratings (Last item in group) */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => {
              if (onOpenReviews) onOpenReviews();
              else setShowReviewsModal(true);
            }}
            style={[
              styles.navItem,
              {
                borderBottomWidth: 0,
                flexDirection: isRTL ? 'row-reverse' : 'row',
              },
            ]}
          >
            <View style={[styles.navTextCol, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
              <AppText variant="bodyLarge" weight="bold" color={isDark ? '#FFFFFF' : '#111827'}>
                {isUrdu ? 'ریویوز اور ریٹنگز' : 'Reviews & Ratings'}
              </AppText>
              <AppText variant="caption" color={isDark ? '#9CA3AF' : '#6B7280'}>
                {isUrdu ? 'ورکرز کی جانب سے دیا گیا فیڈ بیک' : 'Feedback from workers'}
              </AppText>
            </View>
            <Ionicons
              name={isRTL ? 'chevron-back' : 'chevron-forward'}
              size={18}
              color={isDark ? '#9CA3AF' : '#9CA3AF'}
            />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Unified Bottom Tab Bar */}
      <CustomerBottomTabBar
        activeTab="profile"
        onPressHome={() => (onOpenHome ? onOpenHome() : onBack?.())}
        onPressMyJobs={() => onOpenMyJobs?.()}
        onPressPostJob={() => onOpenPostJob?.()}
        onPressChat={() => (onOpenChat ? onOpenChat() : onOpenHelpCenter?.())}
        onPressProfile={() => {}}
      />

      {/* Reviews Modal */}
      <Modal
        visible={showReviewsModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowReviewsModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.reviewsModalContent,
              { backgroundColor: isDark ? '#1F2937' : '#FFFFFF' },
            ]}
          >
            <View
              style={[
                styles.reviewsModalHeader,
                {
                  borderBottomColor: isDark ? '#374151' : '#F3F4F6',
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                },
              ]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="star" size={20} color="#F59E0B" style={{ marginRight: 6 }} />
                <AppText variant="h3" weight="bold" color={isDark ? '#FFFFFF' : '#111827'}>
                  {isUrdu ? 'ورکرز کے ریویوز (4.8 ★)' : 'Worker Reviews (4.8 ★)'}
                </AppText>
              </View>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => setShowReviewsModal(false)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="close" size={24} color={isDark ? '#9CA3AF' : '#6B7280'} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 360 }}>
              {sampleReviews.map((rev) => (
                <View
                  key={rev.id}
                  style={[
                    styles.reviewItem,
                    {
                      borderBottomColor: isDark ? '#374151' : '#F3F4F6',
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.reviewTopRow,
                      { flexDirection: isRTL ? 'row-reverse' : 'row' },
                    ]}
                  >
                    <AppText variant="bodyMedium" weight="bold" color={isDark ? '#FFFFFF' : '#111827'}>
                      {rev.workerName}
                    </AppText>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Ionicons name="star" size={14} color="#F59E0B" />
                      <AppText
                        variant="caption"
                        weight="bold"
                        color="#F59E0B"
                        style={{ marginLeft: 3 }}
                      >
                        {rev.rating}
                      </AppText>
                    </View>
                  </View>
                  <AppText
                    variant="caption"
                    color={isDark ? '#9CA3AF' : '#6B7280'}
                    style={{ marginTop: 2, textAlign: isRTL ? 'right' : 'left' }}
                  >
                    {rev.date}
                  </AppText>
                  <AppText
                    variant="bodyMedium"
                    color={isDark ? '#E5E7EB' : '#374151'}
                    style={{ marginTop: 6, textAlign: isRTL ? 'right' : 'left' }}
                  >
                    "{rev.comment}"
                  </AppText>
                </View>
              ))}
            </ScrollView>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setShowReviewsModal(false)}
              style={styles.reviewsCloseBtn}
            >
              <AppText variant="bodyLarge" weight="bold" color="#FFFFFF">
                {isUrdu ? 'بند کریں' : 'Close'}
              </AppText>
            </TouchableOpacity>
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
    paddingBottom: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
  },
  scrollContent: {
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  cardWrapper: {
    marginBottom: 16,
  },
  greetingRedBox: {
    backgroundColor: '#DC2626',
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 10,
    elevation: 4,
  },
  redBoxDecorCircle: {
    position: 'absolute',
    top: -24,
    right: -24,
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  avatarWrap: {
    position: 'relative',
  },
  avatarImg: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2.5,
    borderColor: '#FFFFFF',
    backgroundColor: '#FFFFFF',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 13,
    height: 13,
    borderRadius: 6.5,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#DC2626',
  },
  headerTextWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  userNameText: {
    fontSize: 19,
    lineHeight: 24,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  locationText: {
    fontSize: 12.5,
  },
  ratingRowUnderLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingScore: {
    fontSize: 12,
    marginLeft: 3,
  },
  jobsCount: {
    fontSize: 11,
    marginLeft: 4,
  },
  // 3 Stats Row
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 10,
  },
  statCard: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  statIconWrap: {
    marginBottom: 6,
    alignItems: 'center',
    justifyContent: 'center',
    height: 28,
  },
  statValue: {
    fontSize: 18,
    lineHeight: 22,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11.5,
    textAlign: 'center',
  },
  // Nav Group
  navGroup: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  navItem: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderBottomWidth: 1,
  },
  navTextCol: {
    flex: 1,
  },
  // Modals
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  reviewsModalContent: {
    width: '100%',
    maxWidth: 380,
    borderRadius: 20,
    padding: 20,
  },
  reviewsModalHeader: {
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 12,
    borderBottomWidth: 1,
    marginBottom: 12,
  },
  reviewItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  reviewTopRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reviewsCloseBtn: {
    backgroundColor: '#DC2626',
    borderRadius: 12,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },

});

export default CustomerProfileScreen;
