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
import { PostedWaitingJobItem, JobWorkerMessage } from '../../data/jobsData';

export interface JobMessagesScreenProps {
  job: PostedWaitingJobItem;
  onBack: () => void;
  onChatWithWorker?: (worker: JobWorkerMessage, job: PostedWaitingJobItem) => void;
  onAcceptOffer?: (worker: JobWorkerMessage, job: PostedWaitingJobItem) => void;
}

export const JobMessagesScreen: React.FC<JobMessagesScreenProps> = ({
  job,
  onBack,
  onChatWithWorker,
  onAcceptOffer,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const isUrdu = language === 'ur';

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
          {isUrdu ? 'جاب کے پیغامات' : 'Job Messages'}
        </AppText>

        <View style={{ width: 38 }} />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scrollBody,
          { paddingBottom: insets.bottom + 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Job Detail Summary Card - FULL RED CARD */}
        <View
          style={[
            styles.jobSummaryCardRed,
            {
              backgroundColor: '#DC2626',
            },
          ]}
        >
          {/* Header Row: Category & Status */}
          <View
            style={[
              styles.summaryHeaderRow,
              { flexDirection: isRTL ? 'row-reverse' : 'row' },
            ]}
          >
            <View style={styles.categoryPillOnRed}>
              <AppText
                variant="caption"
                weight="bold"
                color="#FFFFFF"
                style={{ fontSize: 11.5 }}
              >
                {isUrdu ? job.categoryUr : job.category}
              </AppText>
            </View>

            {/* Status tag in soft yellow on red card */}
            <AppText
              variant="caption"
              weight="bold"
              color="#FEF08A"
              style={{ fontSize: 13 }}
            >
              {isUrdu ? 'منتظر' : 'Waiting'}
            </AppText>
          </View>

          {/* Job Title */}
          <AppText
            variant="h3"
            weight="bold"
            color="#FFFFFF"
            style={[
              styles.jobTitleTextOnRed,
              { textAlign: isRTL ? 'right' : 'left' },
            ]}
          >
            {isUrdu ? job.titleUr : job.title}
          </AppText>

          {/* Job Description preview */}
          <AppText
            variant="bodySmall"
            color="#FEE2E2"
            style={[
              styles.jobDescTextOnRed,
              { textAlign: isRTL ? 'right' : 'left' },
            ]}
            numberOfLines={2}
          >
            {isUrdu ? job.descriptionUr : job.description}
          </AppText>

          {/* Meta Info: Location & Schedule (White icons and text on red) */}
          <View style={styles.metaDividerOnRed}>
            <View
              style={[
                styles.metaRow,
                { flexDirection: isRTL ? 'row-reverse' : 'row' },
              ]}
            >
              <Image
                source={require('../../../assets/icons/city-pin.png')}
                style={{
                  width: 14,
                  height: 14,
                  tintColor: '#FFFFFF',
                  marginRight: isRTL ? 0 : 6,
                  marginLeft: isRTL ? 6 : 0,
                }}
                resizeMode="contain"
              />
              <AppText
                variant="caption"
                color="#FFFFFF"
                style={styles.metaText}
                numberOfLines={1}
              >
                {isUrdu ? job.addressUr : job.address}
              </AppText>
            </View>

            <View
              style={[
                styles.metaRow,
                {
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                  marginTop: 5,
                },
              ]}
            >
              <Ionicons name="time-outline" size={14} color="#FFFFFF" />
              <AppText
                variant="caption"
                color="#FEE2E2"
                style={[
                  styles.metaText,
                  isRTL ? { marginRight: 6 } : { marginLeft: 6 },
                ]}
              >
                {job.date} • {job.time}
              </AppText>
            </View>
          </View>
        </View>

        {/* Messages / Offers Section Header */}
        <View
          style={[
            styles.sectionHeadingWrap,
            { alignItems: isRTL ? 'flex-end' : 'flex-start' },
          ]}
        >
          <AppText
            variant="bodyLarge"
            weight="bold"
            color={isDark ? '#FFFFFF' : '#111827'}
            style={{ textAlign: isRTL ? 'right' : 'left' }}
          >
            {isUrdu
              ? `موصول شدہ پیغامات اور آفرز (${job.messages.length})`
              : `Received Messages & Offers (${job.messages.length})`}
          </AppText>
          <AppText
            variant="caption"
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={{ marginTop: 2, textAlign: isRTL ? 'right' : 'left' }}
          >
            {isUrdu
              ? 'کاریگر سے براہ راست چیٹ کریں یا آفر قبول کر کے ہائر کریں'
              : 'Chat directly with workers or accept an offer to hire'}
          </AppText>
        </View>

        {/* Worker Messages List */}
        {job.messages.map((workerMsg) => (
          <View
            key={workerMsg.id}
            style={[
              styles.workerOfferCard,
              {
                backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                borderColor: isDark ? '#374151' : '#E5E7EB',
              },
            ]}
          >
            {/* Worker Top Row: Avatar on left + Name with Skill next to it (cleanly left aligned) */}
            <View
              style={[
                styles.workerOfferTopRow,
                { flexDirection: 'row', alignItems: 'flex-start' },
              ]}
            >
              {/* Photo Column: Avatar + Rating & Jobs completed below photo */}
              <View style={styles.workerPhotoColumn}>
                <View style={styles.workerAvatarWrap}>
                  <Image
                    source={workerMsg.avatar}
                    style={styles.workerAvatar}
                  />
                  {workerMsg.isOnline && (
                    <View
                      style={[
                        styles.onlineDot,
                        { borderColor: isDark ? '#1F2937' : '#FFFFFF' },
                      ]}
                    />
                  )}
                </View>

                {/* Rating and completed jobs directly under photo */}
                <View style={styles.underPhotoStats}>
                  <View
                    style={[
                      styles.starRowMini,
                      { flexDirection: 'row', alignItems: 'center' },
                    ]}
                  >
                    <Ionicons name="star" size={11} color="#FBBF24" />
                    <AppText
                      variant="caption"
                      weight="bold"
                      color={isDark ? '#FBBF24' : '#D97706'}
                      style={{ fontSize: 11, marginHorizontal: 2 }}
                    >
                      {workerMsg.rating.toFixed(1)}
                    </AppText>
                  </View>

                  <AppText
                    variant="caption"
                    color={isDark ? '#9CA3AF' : '#6B7280'}
                    style={{ fontSize: 10, marginTop: 1, textAlign: 'center' }}
                  >
                    {workerMsg.reviewsCount} {isUrdu ? 'جابز' : 'jobs'}
                  </AppText>
                </View>
              </View>

              {/* Worker Info Column: Cleanly Left-Aligned Name with Skill right next to it */}
              <View
                style={[
                  styles.workerInfoCol,
                  {
                    alignItems: 'flex-start',
                    marginLeft: 12,
                    marginRight: 0,
                  },
                ]}
              >
                <View
                  style={[
                    styles.nameSkillRow,
                    {
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'flex-start',
                      flexWrap: 'wrap',
                    },
                  ]}
                >
                  <AppText
                    variant="bodyLarge"
                    weight="bold"
                    color={isDark ? '#FFFFFF' : '#111827'}
                    style={{ fontSize: 15, textAlign: 'left' }}
                  >
                    {isUrdu ? workerMsg.workerNameUr : workerMsg.workerName}
                  </AppText>

                  {/* Skill right next to name */}
                  <View
                    style={[
                      styles.skillBadgeNextToName,
                      {
                        backgroundColor: isDark
                          ? 'rgba(220, 38, 38, 0.16)'
                          : '#FEF2F2',
                        marginLeft: 8,
                        marginRight: 0,
                      },
                    ]}
                  >
                    <AppText
                      variant="caption"
                      weight="bold"
                      color={isDark ? '#F87171' : '#DC2626'}
                      style={{ fontSize: 11, textAlign: 'left' }}
                    >
                      {isUrdu ? workerMsg.skillUr : workerMsg.skill}
                    </AppText>
                  </View>
                </View>

                {/* Online indicator */}
                <AppText
                  variant="caption"
                  color={workerMsg.isOnline ? '#10B981' : isDark ? '#9CA3AF' : '#6B7280'}
                  style={{ marginTop: 3, textAlign: 'left' }}
                >
                  {workerMsg.isOnline
                    ? isUrdu
                      ? '● آن لائن دستیاب'
                      : '● Online Available'
                    : isUrdu
                    ? 'آف لائن'
                    : 'Offline'}
                </AppText>
              </View>
            </View>

            {/* Worker Message Bubble */}
            <View
              style={[
                styles.messageBubble,
                {
                  backgroundColor: isDark ? '#111827' : '#F9FAFB',
                  borderColor: isDark ? '#374151' : '#F3F4F6',
                },
              ]}
            >
              <AppText
                variant="bodySmall"
                color={isDark ? '#E5E7EB' : '#374151'}
                style={[
                  styles.messageText,
                  { textAlign: isRTL ? 'right' : 'left' },
                ]}
              >
                {isUrdu ? workerMsg.messageTextUr : workerMsg.messageText}
              </AppText>

              <AppText
                variant="caption"
                color={isDark ? '#6B7280' : '#9CA3AF'}
                style={[
                  styles.timeAgoText,
                  { textAlign: isRTL ? 'left' : 'right' },
                ]}
              >
                {isUrdu ? workerMsg.timeAgoUr : workerMsg.timeAgo}
              </AppText>
            </View>

            {/* Full Width Offer Bar right above the two bottom action buttons */}
            <View
              style={[
                styles.fullWidthOfferBar,
                {
                  backgroundColor: isDark
                    ? 'rgba(16, 185, 129, 0.14)'
                    : '#ECFDF5',
                  borderColor: isDark ? 'rgba(16, 185, 129, 0.28)' : '#A7F3D0',
                  flexDirection: isRTL ? 'row-reverse' : 'row',
                },
              ]}
            >
              <View
                style={[
                  styles.offerLabelRow,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
              >
                <Ionicons name="pricetag-outline" size={16} color="#059669" />
                <AppText
                  variant="bodyMedium"
                  weight="medium"
                  color={isDark ? '#D1FAE5' : '#065F46'}
                  style={isRTL ? { marginRight: 6 } : { marginLeft: 6 }}
                >
                  {isUrdu ? 'کاریگر کی پیشکش:' : 'Worker Offer:'}
                </AppText>
              </View>

              <AppText
                variant="h3"
                weight="bold"
                color={isDark ? '#34D399' : '#059669'}
                style={{ fontSize: 16.5 }}
              >
                {workerMsg.priceOffer}
              </AppText>
            </View>

            {/* Bottom Two Action Buttons: Chat & Accept Offer */}
            <View
              style={[
                styles.offerActionsRow,
                { flexDirection: isRTL ? 'row-reverse' : 'row' },
              ]}
            >
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => onChatWithWorker?.(workerMsg, job)}
                style={[
                  styles.chatBtn,
                  {
                    backgroundColor: isDark ? '#374151' : '#F3F4F6',
                    borderColor: isDark ? '#4B5563' : '#E5E7EB',
                  },
                ]}
              >
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={16}
                  color={isDark ? '#F9FAFB' : '#1F2937'}
                  style={isRTL ? { marginLeft: 5 } : { marginRight: 5 }}
                />
                <AppText
                  variant="bodyMedium"
                  weight="bold"
                  color={isDark ? '#F9FAFB' : '#1F2937'}
                  style={{ fontSize: 13.5 }}
                >
                  {isUrdu ? 'چیٹ کریں' : 'Chat'}
                </AppText>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => onAcceptOffer?.(workerMsg, job)}
                style={styles.acceptBtn}
              >
                <AppText
                  variant="bodyMedium"
                  weight="bold"
                  color="#FFFFFF"
                  style={{ fontSize: 13.5 }}
                >
                  {isUrdu ? 'آفر قبول کریں' : 'Accept Offer'}
                </AppText>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    flex: 1,
    textAlign: 'center',
  },
  scrollBody: {
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  jobSummaryCardRed: {
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 3,
  },
  summaryHeaderRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryPillOnRed: {
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
  },
  jobTitleTextOnRed: {
    fontSize: 16.5,
    lineHeight: 22,
    marginBottom: 6,
  },
  jobDescTextOnRed: {
    fontSize: 12.5,
    lineHeight: 18,
    marginBottom: 10,
  },
  metaDividerOnRed: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.25)',
    paddingTop: 8,
  },
  metaRow: {
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
  },
  sectionHeadingWrap: {
    marginBottom: 12,
  },
  workerOfferCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  workerOfferTopRow: {
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  workerPhotoColumn: {
    alignItems: 'center',
    width: 60,
  },
  workerAvatarWrap: {
    position: 'relative',
  },
  workerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F3F4F6',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#10B981',
    borderWidth: 2,
  },
  underPhotoStats: {
    alignItems: 'center',
    marginTop: 4,
  },
  starRowMini: {
    alignItems: 'center',
  },
  workerInfoCol: {
    flex: 1,
  },
  nameSkillRow: {
    flexWrap: 'wrap',
  },
  skillBadgeNextToName: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  messageBubble: {
    borderRadius: 10,
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
  },
  messageText: {
    fontSize: 13,
    lineHeight: 19,
  },
  timeAgoText: {
    fontSize: 11,
    marginTop: 4,
  },
  fullWidthOfferBar: {
    width: '100%',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  offerLabelRow: {
    alignItems: 'center',
  },
  offerActionsRow: {
    alignItems: 'center',
    gap: 10,
  },
  chatBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 1,
    paddingVertical: 9,
  },
  acceptBtn: {
    flex: 1.3,
    backgroundColor: '#DC2626',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
  },
});

export default JobMessagesScreen;
