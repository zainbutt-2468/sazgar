import React from 'react';
import { View, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { borderRadius, shadows, spacing } from '../../theme/spacing';
import { AppText } from '../ui/Text';
import { Badge } from '../ui/Display';
import { Button } from '../ui/Button';

export interface JobCardProps {
  title: string;
  category: string;
  budget: string;
  location: string;
  timeAgo: string;
  proposalsCount?: number;
  status?: 'open' | 'in_progress' | 'completed';
  onApply?: () => void;
  onPress?: () => void;
  style?: ViewStyle;
}

export const JobCard: React.FC<JobCardProps> = ({
  title,
  category,
  budget,
  location,
  timeAgo,
  proposalsCount = 3,
  status = 'open',
  onApply,
  onPress,
  style,
}) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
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
      <View style={styles.headerRow}>
        <Badge
          label={category}
          variant="primary"
          icon="construct-outline"
        />
        <Badge
          label={status === 'open' ? 'Urgent / Open' : status.toUpperCase()}
          variant={status === 'open' ? 'success' : 'neutral'}
        />
      </View>

      <AppText variant="h3" weight="bold" color={colors.textMain} style={styles.title}>
        {title}
      </AppText>

      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Ionicons name="location-outline" size={14} color={colors.textMuted} />
          <AppText variant="bodySmall" color={colors.textMuted}>
            {location}
          </AppText>
        </View>

        <View style={styles.metaItem}>
          <Ionicons name="time-outline" size={14} color={colors.textMuted} />
          <AppText variant="bodySmall" color={colors.textMuted}>
            {timeAgo}
          </AppText>
        </View>
      </View>

      <View style={[styles.footerRow, { borderTopColor: colors.borderSubtle }]}>
        <View>
          <AppText variant="caption" color={colors.textMuted}>Estimated Budget</AppText>
          <AppText variant="h3" weight="bold" color={colors.primary}>
            {budget}
          </AppText>
        </View>

        <Button
          title="Apply Now"
          variant="primary"
          size="sm"
          onPress={onApply || (() => {})}
          icon={<Ionicons name="send" size={13} color="#FFFFFF" />}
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  title: {
    marginVertical: 6,
    lineHeight: 24,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: spacing.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
  },
});
