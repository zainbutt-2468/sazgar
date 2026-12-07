import React, { useState } from 'react';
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
import {
  ACTIVE_RUNNING_JOBS,
  JobItem,
  POSTED_WAITING_JOBS,
  PostedWaitingJobItem,
} from '../../data/jobsData';

export interface MyJobsScreenProps {
  onBack?: () => void;
  onOpenJobHistory?: () => void;
  onSelectJob?: (job: JobItem) => void;
  onOpenJobMessages?: (job: PostedWaitingJobItem) => void;
  onStartChatting?: (workerChatId: string, job: JobItem) => void;
  onOpenHome?: () => void;
  onOpenPostJob?: () => void;
  onOpenChat?: () => void;
  onOpenProfile?: () => void;
}

export const MyJobsScreen: React.FC<MyJobsScreenProps> = ({
  onBack,
  onOpenJobHistory,
  onSelectJob,
  onOpenJobMessages,
  onStartChatting,
  onOpenHome,
  onOpenPostJob,
  onOpenChat,
  onOpenProfile,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const isUrdu = language === 'ur';

  const runningJobs = ACTIVE_RUNNING_JOBS;
  const waitingJobs = POSTED_WAITING_JOBS;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? '#111827' : '#F9FAFB' },
      ]}
    >
      {/* Top Header - Centered title matching app standard */}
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
          {isUrdu ? 'میری جابز' : 'My Jobs'}
        </AppText>

        <View style={{ width: 38 }} />
      </View>

      {/* Black & White Job History Button above jobs list */}
      {onOpenJobHistory && (
        <View style={styles.topHistoryBtnWrap}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={onOpenJobHistory}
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
              {isUrdu ? 'جاب ہسٹری' : 'Job History'}
            </AppText>
          </TouchableOpacity>
        </View>
      )}

      {/* Jobs List (Shows all jobs: Waiting jobs & In-Progress running jobs) */}
      <ScrollView
        contentContainerStyle={[
          styles.jobsListScroll,
          { paddingBottom: insets.bottom + 85 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {waitingJobs.length === 0 && runningJobs.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Ionicons name="briefcase-outline" size={48} color="#DC2626" />
            <AppText
              variant="h3"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              style={{ marginTop: 14 }}
            >
              {isUrdu ? 'اس وقت کوئی فعال یا منتظر جاب نہیں ہے' : 'No Active or Waiting Jobs'}
            </AppText>
          </View>
        ) : (
          <>
            {/* 1. Waiting for Worker Jobs (Uploaded, no worker yet) */}
            {waitingJobs.map((job) => (
              <View
                key={job.id}
                style={[
                  styles.jobCard,
                  {
                    backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                    borderColor: isDark ? '#374151' : '#E5E7EB',
                  },
                ]}
              >
                {/* Job Header: Category & Fully Red Waiting Tag (without icon & box) */}
                <View
                  style={[
                    styles.cardHeaderRow,
                    { flexDirection: isRTL ? 'row-reverse' : 'row' },
                  ]}
                >
                  <View
                    style={[
                      styles.categoryPill,
                      {
                        backgroundColor: isDark
                          ? 'rgba(220, 38, 38, 0.16)'
                          : '#FEF2F2',
                      },
                    ]}
                  >
                    <AppText
                      variant="caption"
                      weight="bold"
                      color={isDark ? '#F87171' : '#DC2626'}
                      style={{ fontSize: 11.5 }}
                    >
                      {isUrdu ? job.categoryUr : job.category}
                    </AppText>
                  </View>

                  {/* Yellow status tag for waiting */}
                  <AppText
                    variant="caption"
                    weight="bold"
                    color={isDark ? '#FBBF24' : '#D97706'}
                    style={styles.statusTagText}
                  >
                    {isUrdu ? 'منتظر' : 'Waiting'}
                  </AppText>
                </View>

                {/* Job Title */}
                <AppText
                  variant="h3"
                  weight="bold"
                  color={isDark ? '#FFFFFF' : '#111827'}
                  style={[
                    styles.jobTitleText,
                    { textAlign: isRTL ? 'right' : 'left' },
                  ]}
                  numberOfLines={2}
                >
                  {isUrdu ? job.titleUr : job.title}
                </AppText>

                {/* Description Preview */}
                <AppText
                  variant="bodySmall"
                  color={isDark ? '#9CA3AF' : '#4B5563'}
                  style={[
                    styles.descriptionPreview,
                    { textAlign: isRTL ? 'right' : 'left' },
                  ]}
                  numberOfLines={2}
                >
                  {isUrdu ? job.descriptionUr : job.description}
                </AppText>

                {/* Location & Time Info (No price for waiting jobs) */}
                <View
                  style={[
                    styles.infoMetaWrap,
                    { borderTopColor: isDark ? '#374151' : '#E5E7EB' },
                  ]}
                >
                  <View
                    style={[
                      styles.metaRow,
                      { flexDirection: isRTL ? 'row-reverse' : 'row' },
                    ]}
                  >
                    <Image
                      source={require('../../../assets/icons/city-pin.png')}
                      style={[
                        styles.locationIconPng,
                        isRTL ? { marginLeft: 6 } : { marginRight: 6 },
                      ]}
                      resizeMode="contain"
                    />
                    <AppText
                      variant="caption"
                      weight="medium"
                      color={isDark ? '#D1D5DB' : '#374151'}
                      numberOfLines={1}
                      style={styles.metaText}
                    >
                      {isUrdu ? job.addressUr : job.address}
                    </AppText>
                  </View>

                  <View
                    style={[
                      styles.metaRow,
                      {
                        flexDirection: isRTL ? 'row-reverse' : 'row',
                        marginTop: 4,
                      },
                    ]}
                  >
                    <Ionicons name="time-outline" size={15} color="#DC2626" />
                    <AppText
                      variant="caption"
                      weight="medium"
                      color={isDark ? '#9CA3AF' : '#6B7280'}
                      style={[
                        styles.metaText,
                        isRTL ? { marginRight: 6 } : { marginLeft: 6 },
                      ]}
                    >
                      {job.date} • {job.time}
                    </AppText>
                  </View>
                </View>

                {/* Bottom Action: Messages button (No icon or arrow) */}
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => onOpenJobMessages?.(job)}
                  style={styles.messagesActionBtn}
                >
                  <AppText
                    variant="bodyMedium"
                    weight="bold"
                    color="#FFFFFF"
                    style={{ fontSize: 14.5 }}
                  >
                    {isUrdu
                      ? `پیغامات اور آفرز (${job.offersCount})`
                      : `Messages & Offers (${job.offersCount})`}
                  </AppText>
                </TouchableOpacity>
              </View>
            ))}

            {/* 2. In-Progress Running Jobs */}
            {runningJobs.map((job) => (
              <TouchableOpacity
                key={job.id}
                activeOpacity={0.92}
                onPress={() => onSelectJob?.(job)}
                style={[
                  styles.jobCard,
                  {
                    backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                    borderColor: isDark ? '#374151' : '#E5E7EB',
                  },
                ]}
              >
                {/* Job Header: Category & Fully Red In Progress Tag (without icon & box) */}
                <View
                  style={[
                    styles.cardHeaderRow,
                    { flexDirection: isRTL ? 'row-reverse' : 'row' },
                  ]}
                >
                  <View
                    style={[
                      styles.categoryPill,
                      {
                        backgroundColor: isDark
                          ? 'rgba(220, 38, 38, 0.16)'
                          : '#FEF2F2',
                      },
                    ]}
                  >
                    <AppText
                      variant="caption"
                      weight="bold"
                      color={isDark ? '#F87171' : '#DC2626'}
                      style={{ fontSize: 11.5 }}
                    >
                      {isUrdu ? job.categoryUr : job.category}
                    </AppText>
                  </View>

                  {/* Green status tag for in progress */}
                  <AppText
                    variant="caption"
                    weight="bold"
                    color={isDark ? '#34D399' : '#059669'}
                    style={styles.statusTagText}
                  >
                    {isUrdu ? 'زیرِ کار' : 'In Progress'}
                  </AppText>
                </View>

                {/* Job Title */}
                <AppText
                  variant="h3"
                  weight="bold"
                  color={isDark ? '#FFFFFF' : '#111827'}
                  style={[
                    styles.jobTitleText,
                    { textAlign: isRTL ? 'right' : 'left' },
                  ]}
                  numberOfLines={2}
                >
                  {isUrdu ? job.titleUr : job.title}
                </AppText>

                {/* Description preview */}
                <AppText
                  variant="bodySmall"
                  color={isDark ? '#9CA3AF' : '#4B5563'}
                  style={[
                    styles.descriptionPreview,
                    { textAlign: isRTL ? 'right' : 'left' },
                  ]}
                  numberOfLines={2}
                >
                  {isUrdu ? job.descriptionUr : job.description}
                </AppText>

                {/* Location & Time Info */}
                <View
                  style={[
                    styles.infoMetaWrap,
                    { borderTopColor: isDark ? '#374151' : '#E5E7EB' },
                  ]}
                >
                  <View
                    style={[
                      styles.metaRow,
                      { flexDirection: isRTL ? 'row-reverse' : 'row' },
                    ]}
                  >
                    <Image
                      source={require('../../../assets/icons/city-pin.png')}
                      style={[
                        styles.locationIconPng,
                        isRTL ? { marginLeft: 6 } : { marginRight: 6 },
                      ]}
                      resizeMode="contain"
                    />
                    <AppText
                      variant="caption"
                      weight="medium"
                      color={isDark ? '#D1D5DB' : '#374151'}
                      numberOfLines={1}
                      style={styles.metaText}
                    >
                      {isUrdu ? job.addressUr : job.address}
                    </AppText>
                  </View>

                  <View
                    style={[
                      styles.metaRow,
                      {
                        flexDirection: isRTL ? 'row-reverse' : 'row',
                        marginTop: 4,
                      },
                    ]}
                  >
                    <Ionicons name="time-outline" size={15} color="#DC2626" />
                    <AppText
                      variant="caption"
                      weight="medium"
                      color={isDark ? '#9CA3AF' : '#6B7280'}
                      style={[
                        styles.metaText,
                        isRTL ? { marginRight: 6 } : { marginLeft: 6 },
                      ]}
                    >
                      {job.date} • {job.time}
                    </AppText>

                    <View style={{ flex: 1 }} />

                    <AppText
                      variant="bodyLarge"
                      weight="bold"
                      color="#DC2626"
                      style={{ fontSize: 16 }}
                    >
                      {job.price}
                    </AppText>
                  </View>
                </View>

                {/* Worker Information Section */}
                <View
                  style={[
                    styles.workerSectionCard,
                    {
                      backgroundColor: isDark ? '#111827' : '#F9FAFB',
                      borderColor: isDark ? '#374151' : '#F3F4F6',
                      flexDirection: isRTL ? 'row-reverse' : 'row',
                    },
                  ]}
                >
                  <View style={styles.workerAvatarWrap}>
                    <Image source={job.worker.avatar} style={styles.workerAvatar} />
                    {job.worker.isOnline && (
                      <View
                        style={[
                          styles.workerOnlineDot,
                          { borderColor: isDark ? '#111827' : '#FFFFFF' },
                        ]}
                      />
                    )}
                  </View>

                  <View
                    style={[
                      styles.workerDetailsCol,
                      { alignItems: isRTL ? 'flex-end' : 'flex-start' },
                    ]}
                  >
                    <AppText
                      variant="bodyMedium"
                      weight="bold"
                      color={isDark ? '#FFFFFF' : '#111827'}
                      numberOfLines={1}
                    >
                      {isUrdu ? job.worker.nameUr : job.worker.name}
                    </AppText>

                    <AppText
                      variant="caption"
                      weight="medium"
                      color={isDark ? '#9CA3AF' : '#6B7280'}
                      style={{ marginTop: 1 }}
                    >
                      {isUrdu ? job.worker.skillUr : job.worker.skill}
                    </AppText>
                  </View>

                  <View
                    style={[
                      styles.ratingWrap,
                      {
                        backgroundColor: isDark
                          ? 'rgba(245, 158, 11, 0.16)'
                          : '#FEF3C7',
                        flexDirection: isRTL ? 'row-reverse' : 'row',
                      },
                    ]}
                  >
                    <Ionicons name="star" size={14} color="#FBBF24" />
                    <AppText
                      variant="caption"
                      weight="bold"
                      color={isDark ? '#FBBF24' : '#111827'}
                      style={{ marginLeft: 3 }}
                    >
                      {job.worker.rating.toFixed(1)}
                    </AppText>
                  </View>
                </View>

                {/* Bottom Action: View Details Button (No Icon) */}
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => onSelectJob?.(job)}
                  style={styles.viewDetailsBtn}
                >
                  <AppText
                    variant="bodyMedium"
                    weight="bold"
                    color="#FFFFFF"
                    style={{
                      fontSize: 14.5,
                    }}
                  >
                    {isUrdu ? 'تفصیلات دیکھیں' : 'View Details'}
                  </AppText>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </>
        )}
      </ScrollView>

      {/* Unified Bottom Tab Bar */}
      <CustomerBottomTabBar
        activeTab="myjobs"
        onPressHome={() => (onOpenHome ? onOpenHome() : onBack?.())}
        onPressMyJobs={() => {}}
        onPressPostJob={() => onOpenPostJob?.()}
        onPressChat={() => onOpenChat?.()}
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
  jobsListScroll: {
    padding: 16,
    paddingTop: 8,
    gap: 14,
  },
  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  jobCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  cardHeaderRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  categoryPill: {
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusPulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
  },
  jobTitleText: {
    fontSize: 16.5,
    lineHeight: 22,
    marginBottom: 6,
  },
  descriptionPreview: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 10,
  },
  infoMetaWrap: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E5E7EB',
    paddingTop: 8,
    marginBottom: 12,
  },
  metaRow: {
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12.5,
    flex: 1,
  },
  workerSectionCard: {
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 12,
  },
  workerAvatarWrap: {
    position: 'relative',
  },
  workerAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E5E7EB',
  },
  workerOnlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#10B981',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  workerDetailsCol: {
    flex: 1,
    marginHorizontal: 10,
    justifyContent: 'center',
  },
  ratingWrap: {
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
  },
  statusTagText: {
    fontSize: 13,
  },
  locationIconPng: {
    width: 14,
    height: 14,
    tintColor: '#DC2626',
  },
  viewDetailsBtn: {
    width: '100%',
    height: 44,
    borderRadius: 12,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
  },
  messagesActionBtn: {
    width: '100%',
    height: 44,
    borderRadius: 12,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
  },
});

export default MyJobsScreen;
