import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';
import { CustomerBottomTabBar } from '../../components/navigation/CustomerBottomTabBar';
import { USER_REVIEWS, UserReviewItem } from '../../data/reviewsData';

export interface ReviewsScreenProps {
  onBack: () => void;
  onOpenHome?: () => void;
  onOpenMyJobs?: () => void;
  onOpenPostJob?: () => void;
  onOpenChat?: () => void;
  onOpenProfile?: () => void;
}

export const ReviewsScreen: React.FC<ReviewsScreenProps> = ({
  onBack,
  onOpenHome,
  onOpenMyJobs,
  onOpenPostJob,
  onOpenChat,
  onOpenProfile,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const isUrdu = language === 'ur';

  const reviews = USER_REVIEWS;

  // Calculate average rating
  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length
        ).toFixed(1)
      : '5.0';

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
          {isUrdu ? 'میرے ریویوز' : 'My Reviews'}
        </AppText>

        {/* Empty 38px spacer to keep title centered */}
        <View style={{ width: 38 }} />
      </View>

      {/* Reviews List ScrollView (No search bar, pure reviews) */}
      <ScrollView
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + 90 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Rating Summary Card */}
        <View
          style={[
            styles.summaryCard,
            {
              backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
              borderColor: isDark ? '#374151' : '#E5E7EB',
              flexDirection: isRTL ? 'row-reverse' : 'row',
            },
          ]}
        >
          {/* Big Score Block */}
          <View style={styles.scoreBlock}>
            <AppText
              variant="h1"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              style={styles.bigScoreText}
            >
              {averageRating}
            </AppText>
            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Ionicons
                  key={star}
                  name="star"
                  size={14}
                  color="#FBBF24"
                  style={{ marginHorizontal: 1 }}
                />
              ))}
            </View>
          </View>

          {/* Divider */}
          <View
            style={[
              styles.summaryDivider,
              { backgroundColor: isDark ? '#374151' : '#E5E7EB' },
            ]}
          />

          {/* Summary Info */}
          <View
            style={[
              styles.summaryInfoCol,
              { alignItems: isRTL ? 'flex-end' : 'flex-start' },
            ]}
          >
            <AppText
              variant="bodyLarge"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
            >
              {isUrdu ? 'تسلی بخش تجربہ' : 'Satisfaction Rate'}
            </AppText>
            <AppText
              variant="caption"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              style={{ marginTop: 2 }}
            >
              {isUrdu
                ? `${reviews.length} ورکرز کو ریویو دیا جا چکا ہے`
                : `Based on ${reviews.length} reviews given to workers`}
            </AppText>

            <View
              style={[
                styles.satisfactionPill,
                {
                  backgroundColor: isDark
                    ? 'rgba(100, 255, 67, 0.16)'
                    : '#eaffea',
                },
              ]}
            >
              <Ionicons name="checkmark-circle" size={13} color="#64ff43" />
              <AppText
                variant="caption"
                weight="bold"
                color={isDark ? '#64ff43' : '#15803d'}
                style={{ marginLeft: 4 }}
              >
                {isUrdu ? '100% تصدیق شدہ سروسز' : '100% Verified Services'}
              </AppText>
            </View>
          </View>
        </View>

        {/* Reviews List */}
        {reviews.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="star-outline" size={54} color="#9CA3AF" />
            <AppText
              variant="h3"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              style={{ marginTop: 14 }}
            >
              {isUrdu ? 'کوئی ریویو موجود نہیں ہے' : 'No Reviews Yet'}
            </AppText>
            <AppText
              variant="bodyMedium"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              align="center"
              style={{ marginTop: 6, paddingHorizontal: 24 }}
            >
              {isUrdu
                ? 'جب آپ ورکرز کا کام مکمل کر کے ان کو ریٹ کریں گے تو تمام ریویوز یہاں شو ہوں گے۔'
                : 'When you complete jobs and rate workers, all your reviews will be displayed here.'}
            </AppText>
          </View>
        ) : (
          reviews.map((rev) => (
            <View
              key={rev.id}
              style={[
                styles.reviewCard,
                {
                  backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                  borderColor: isDark ? '#374151' : '#E5E7EB',
                },
              ]}
            >
              {/* Card Top: Worker Avatar, Worker Name, Skill & Date */}
              <View
                style={[
                  styles.cardHeaderRow,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
              >
                {/* Worker Avatar with check tick */}
                <View style={styles.avatarWrap}>
                  <Image source={rev.workerAvatar} style={styles.workerAvatar} />
                  <View style={styles.avatarTick}>
                    <Ionicons name="checkmark-circle" size={14} color="#64ff43" />
                  </View>
                </View>

                {/* Worker Name & Skill */}
                <View
                  style={[
                    styles.workerDetailsCol,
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
                    {isUrdu ? rev.workerNameUr : rev.workerName}
                  </AppText>

                  <AppText
                    variant="caption"
                    weight="bold"
                    color="#DC2626"
                    style={{ marginTop: 1, fontSize: 12.5 }}
                  >
                    {isUrdu ? rev.workerSkillUr : rev.workerSkill}
                  </AppText>

                  {/* Service Title */}
                  <AppText
                    variant="caption"
                    color={isDark ? '#9CA3AF' : '#6B7280'}
                    numberOfLines={1}
                    style={{ marginTop: 2, fontSize: 12 }}
                  >
                    {isUrdu ? rev.serviceTitleUr : rev.serviceTitle}
                  </AppText>
                </View>

                {/* Star Rating Badge */}
                <View
                  style={[
                    styles.ratingPill,
                    {
                      backgroundColor: isDark ? '#111827' : '#FEF3C7',
                      borderColor: '#F59E0B',
                    },
                  ]}
                >
                  <Ionicons name="star" size={13} color="#FBBF24" />
                  <AppText
                    variant="caption"
                    weight="bold"
                    color={isDark ? '#FBBF24' : '#B45309'}
                    style={{ marginLeft: 3 }}
                  >
                    {rev.rating.toFixed(1)}
                  </AppText>
                </View>
              </View>

              {/* 5 Interactive-Style Golden Stars Row */}
              <View
                style={[
                  styles.starsRowBlock,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
              >
                <View style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>
                  {[1, 2, 3, 4, 5].map((starNum) => (
                    <Ionicons
                      key={starNum}
                      name={
                        starNum <= Math.floor(rev.rating)
                          ? 'star'
                          : starNum - rev.rating < 1
                          ? 'star-half'
                          : 'star-outline'
                      }
                      size={18}
                      color="#FBBF24"
                      style={{ marginHorizontal: 1 }}
                    />
                  ))}
                </View>

                {/* Date stamp */}
                <AppText
                  variant="caption"
                  color={isDark ? '#9CA3AF' : '#6B7280'}
                  style={{ fontSize: 11.5 }}
                >
                  {isUrdu ? rev.dateUr : rev.date}
                </AppText>
              </View>

              {/* Selected Review Tags (Full solid green pill style) */}
              {rev.tagsUr && rev.tagsUr.length > 0 && (
                <View
                  style={[
                    styles.tagsWrap,
                    { flexDirection: isRTL ? 'row-reverse' : 'row' },
                  ]}
                >
                  {(isUrdu ? rev.tagsUr : rev.tags || []).map((tag, idx) => (
                    <View key={idx} style={styles.tagChip}>
                      <Ionicons
                        name="checkmark-circle"
                        size={12}
                        color="#111827"
                        style={{ marginRight: isRTL ? 0 : 4, marginLeft: isRTL ? 4 : 0 }}
                      />
                      <AppText
                        variant="caption"
                        weight="bold"
                        color="#111827"
                        style={{ fontSize: 11.5 }}
                      >
                        {tag}
                      </AppText>
                    </View>
                  ))}
                </View>
              )}

              {/* Review Comment Text */}
              <View
                style={[
                  styles.commentBox,
                  {
                    backgroundColor: isDark ? '#111827' : '#F9FAFB',
                    borderColor: isDark ? '#374151' : '#E5E7EB',
                  },
                ]}
              >
                <AppText
                  variant="bodyMedium"
                  color={isDark ? '#E5E7EB' : '#374151'}
                  style={[
                    styles.commentText,
                    { textAlign: isRTL ? 'right' : 'left' },
                  ]}
                >
                  "{isUrdu ? rev.commentUr : rev.comment}"
                </AppText>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      {/* Unified Bottom Tab Bar */}
      <CustomerBottomTabBar
        activeTab="profile"
        onPressHome={() => (onOpenHome ? onOpenHome() : onBack())}
        onPressMyJobs={() => (onOpenMyJobs ? onOpenMyJobs() : onBack())}
        onPressPostJob={() => onOpenPostJob?.()}
        onPressChat={() => onOpenChat?.()}
        onPressProfile={() => (onOpenProfile ? onOpenProfile() : onBack())}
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
    paddingBottom: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerBackBtn: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
  },
  countBadge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 12,
    borderWidth: 1,
    minWidth: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    padding: 16,
  },
  summaryCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  scoreBlock: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  bigScoreText: {
    fontSize: 34,
    lineHeight: 38,
  },
  starsRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
  summaryDivider: {
    width: 1,
    height: 48,
    marginHorizontal: 16,
  },
  summaryInfoCol: {
    flex: 1,
    justifyContent: 'center',
  },
  satisfactionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginTop: 6,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  reviewCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeaderRow: {
    alignItems: 'center',
  },
  avatarWrap: {
    position: 'relative',
  },
  workerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  avatarTick: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  workerDetailsCol: {
    flex: 1,
    marginHorizontal: 12,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
  },
  starsRowBlock: {
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(156, 163, 175, 0.2)',
  },
  tagsWrap: {
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 10,
  },
  tagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#64ff43',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },
  commentBox: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    marginTop: 12,
  },
  commentText: {
    fontSize: 13.5,
    lineHeight: 20,
    fontStyle: 'italic',
  },
});

export default ReviewsScreen;
