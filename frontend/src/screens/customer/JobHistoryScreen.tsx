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
import { COMPLETED_HISTORY_JOBS, JobItem } from '../../data/jobsData';

export interface JobHistoryScreenProps {
  onBack: () => void;
  onSelectJob: (job: JobItem) => void;
  onOpenHome?: () => void;
  onOpenMyJobs?: () => void;
  onOpenPostJob?: () => void;
  onOpenChat?: () => void;
  onOpenProfile?: () => void;
}

export const JobHistoryScreen: React.FC<JobHistoryScreenProps> = ({
  onBack,
  onSelectJob,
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

  const completedJobs = COMPLETED_HISTORY_JOBS;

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
          {isUrdu ? 'جاب ہسٹری' : 'Job History'}
        </AppText>

        <View style={{ width: 38 }} />
      </View>

      {/* Completed Jobs Scroll List */}
      <ScrollView
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + 85 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {completedJobs.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Ionicons name="checkmark-done-circle-outline" size={48} color="#9CA3AF" />
            <AppText
              variant="h3"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              style={{ marginTop: 14 }}
            >
              {isUrdu ? 'کوئی جاب ہسٹری نہیں ہے' : 'No Job History'}
            </AppText>
          </View>
        ) : (
          completedJobs.map((job) => {
            const isCancelled = job.status === 'cancelled';
            return (
              <TouchableOpacity
                key={job.id}
                activeOpacity={0.92}
                onPress={() => onSelectJob(job)}
                style={[
                  styles.jobCard,
                  {
                    backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                    borderColor: isDark ? '#374151' : '#E5E7EB',
                  },
                ]}
              >
                {/* Card Top: Category and Completed/Cancelled Badge */}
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
                          ? 'rgba(156, 163, 175, 0.16)'
                          : '#F3F4F6',
                      },
                    ]}
                  >
                    <AppText
                      variant="caption"
                      weight="bold"
                      color={isDark ? '#D1D5DB' : '#4B5563'}
                      style={{ fontSize: 11.5 }}
                    >
                      {isUrdu ? job.categoryUr : job.category}
                    </AppText>
                  </View>

                  <View
                    style={[
                      styles.completedBadge,
                      {
                        backgroundColor: isCancelled
                          ? isDark
                            ? 'rgba(239, 68, 68, 0.16)'
                            : '#FEF2F2'
                          : isDark
                          ? 'rgba(100, 255, 67, 0.16)'
                          : '#eaffea',
                      },
                    ]}
                  >
                    <Ionicons
                      name={isCancelled ? 'close-circle' : 'checkmark-circle'}
                      size={14}
                      color={isCancelled ? '#EF4444' : '#64ff43'}
                    />
                    <AppText
                      variant="caption"
                      weight="bold"
                      color={
                        isCancelled
                          ? isDark
                            ? '#F87171'
                            : '#DC2626'
                          : isDark
                          ? '#64ff43'
                          : '#15803d'
                      }
                      style={{ fontSize: 11.5, marginLeft: 4 }}
                    >
                      {isUrdu ? job.statusLabelUr : job.statusLabel}
                    </AppText>
                  </View>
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

              {/* Location & Completed Date */}
              <View style={styles.infoMetaWrap}>
                <View
                  style={[
                    styles.metaRow,
                    { flexDirection: isRTL ? 'row-reverse' : 'row' },
                  ]}
                >
                  <Ionicons name="location-outline" size={15} color="#6B7280" />
                  <AppText
                    variant="caption"
                    weight="medium"
                    color={isDark ? '#D1D5DB' : '#374151'}
                    numberOfLines={1}
                    style={[
                      styles.metaText,
                      isRTL ? { marginRight: 5 } : { marginLeft: 5 },
                    ]}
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
                  <Ionicons name="calendar-outline" size={15} color="#6B7280" />
                  <AppText
                    variant="caption"
                    weight="medium"
                    color={isDark ? '#9CA3AF' : '#6B7280'}
                    style={[
                      styles.metaText,
                      isRTL ? { marginRight: 5 } : { marginLeft: 5 },
                    ]}
                  >
                    {job.date}
                  </AppText>

                  <View style={{ flex: 1 }} />

                  <AppText
                    variant="bodyLarge"
                    weight="bold"
                    color={isDark ? '#F3F4F6' : '#111827'}
                    style={{ fontSize: 15.5 }}
                  >
                    {job.price}
                  </AppText>
                </View>
              </View>

              {/* Worker Information & View Details Arrow */}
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
                <Image source={job.worker.avatar} style={styles.workerAvatar} />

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

                  <View
                    style={[
                      styles.ratingRow,
                      { flexDirection: isRTL ? 'row-reverse' : 'row' },
                    ]}
                  >
                    <Ionicons name="star" size={13} color="#FBBF24" />
                    <AppText
                      variant="caption"
                      weight="bold"
                      color={isDark ? '#FBBF24' : '#4B5563'}
                      style={{ marginLeft: 3 }}
                    >
                      {job.worker.rating.toFixed(1)}
                    </AppText>
                  </View>
                </View>

                {/* View Details Action Link */}
                <View
                  style={[
                    styles.viewDetailsRow,
                    {
                      backgroundColor: isDark
                        ? 'rgba(220, 38, 38, 0.16)'
                        : '#FEF2F2',
                      flexDirection: isRTL ? 'row-reverse' : 'row',
                    },
                  ]}
                >
                  <AppText
                    variant="caption"
                    weight="bold"
                    color={isDark ? '#F87171' : '#DC2626'}
                    style={{
                      marginRight: isRTL ? 0 : 3,
                      marginLeft: isRTL ? 3 : 0,
                    }}
                  >
                    {isUrdu ? 'تفصیلات' : 'Details'}
                  </AppText>
                  <Ionicons
                    name={isRTL ? 'chevron-back' : 'chevron-forward'}
                    size={15}
                    color={isDark ? '#F87171' : '#DC2626'}
                  />
                </View>
              </View>
            </TouchableOpacity>
          );
        })
      )}
    </ScrollView>

      {/* Unified Bottom Tab Bar */}
      <CustomerBottomTabBar
        activeTab="myjobs"
        onPressHome={() => (onOpenHome ? onOpenHome() : onBack())}
        onPressMyJobs={() => (onOpenMyJobs ? onOpenMyJobs() : onBack())}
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
  listContent: {
    padding: 16,
    gap: 14,
  },
  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 90,
  },
  jobCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 5,
    elevation: 2,
  },
  cardHeaderRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  categoryPill: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  jobTitleText: {
    fontSize: 16.5,
    lineHeight: 22,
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
  },
  workerAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E5E7EB',
  },
  workerDetailsCol: {
    flex: 1,
    marginHorizontal: 10,
    justifyContent: 'center',
  },
  ratingRow: {
    alignItems: 'center',
    marginTop: 2,
  },
  viewDetailsRow: {
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
  },
});

export default JobHistoryScreen;
