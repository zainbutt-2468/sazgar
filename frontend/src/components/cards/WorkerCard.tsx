import React from 'react';
import { View, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { borderRadius, shadows, spacing } from '../../theme/spacing';
import { AppText } from '../ui/Text';
import { Avatar } from '../ui/Media';
import { RatingStars, Badge } from '../ui/Display';
import { Button } from '../ui/Button';

export interface WorkerCardProps {
  name: string;
  category: string;
  rating: number;
  reviewsCount: number;
  location: string;
  hourlyRate: string;
  experienceYears?: number;
  isVerified?: boolean;
  avatarUri?: string;
  onHire?: () => void;
  onViewProfile?: () => void;
  style?: ViewStyle;
}

export const WorkerCard: React.FC<WorkerCardProps> = ({
  name,
  category,
  rating,
  reviewsCount,
  location,
  hourlyRate,
  experienceYears,
  isVerified = true,
  avatarUri,
  onHire,
  onViewProfile,
  style,
}) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onViewProfile}
      style={[
        styles.cardContainer,
        {
          backgroundColor: colors.surfaceElevated,
          borderColor: colors.border,
        },
        shadows.sm,
        style,
      ]}
    >
      {/* Top Profile Header */}
      <View style={styles.topRow}>
        <Avatar
          source={avatarUri ? { uri: avatarUri } : undefined}
          name={name}
          size="lg"
          isVerified={isVerified}
        />

        <View style={styles.infoCol}>
          <View style={styles.nameRow}>
            <AppText variant="h3" weight="bold" color={colors.textMain} numberOfLines={1}>
              {name}
            </AppText>
          </View>

          <AppText variant="bodySmall" weight="semiBold" color={colors.primary}>
            {category}
          </AppText>

          <View style={styles.metaRow}>
            <RatingStars rating={rating} totalReviews={reviewsCount} size={14} />
            <View style={styles.locationPill}>
              <Ionicons name="location-outline" size={13} color={colors.textMuted} />
              <AppText variant="caption" color={colors.textMuted} numberOfLines={1}>
                {location}
              </AppText>
            </View>
          </View>
        </View>
      </View>

      {/* Experience & Price Bar */}
      <View
        style={[
          styles.statsBar,
          { backgroundColor: colors.surfaceHover, borderColor: colors.borderSubtle },
        ]}
      >
        <View style={styles.statItem}>
          <AppText variant="caption" color={colors.textMuted}>Experience</AppText>
          <AppText variant="bodySmall" weight="bold" color={colors.textMain}>
            {experienceYears ? `${experienceYears}+ Years` : 'Certified Pro'}
          </AppText>
        </View>
        <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
        <View style={styles.statItem}>
          <AppText variant="caption" color={colors.textMuted}>Rate</AppText>
          <AppText variant="bodySmall" weight="bold" color={colors.primary}>
            {hourlyRate}
          </AppText>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsRow}>
        <Button
          title="Profile"
          variant="secondary"
          size="sm"
          onPress={onViewProfile || (() => {})}
          style={{ flex: 1, marginRight: 8 }}
        />
        <Button
          title="Hire Now"
          variant="primary"
          size="sm"
          onPress={onHire || (() => {})}
          style={{ flex: 1.3 }}
          icon={<Ionicons name="briefcase-outline" size={15} color="#FFFFFF" />}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    padding: spacing.md,
    marginVertical: 6,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoCol: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 4,
  },
  locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  statsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderRadius: borderRadius.sm,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    marginVertical: 12,
  },
  statItem: {
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 24,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
