import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { borderRadius, spacing } from '../../theme/spacing';
import { AppText } from './Text';

export type BadgeVariant = 'primary' | 'success' | 'warning' | 'danger' | 'neutral';

export const Badge: React.FC<{
  label: string;
  variant?: BadgeVariant;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
}> = ({ label, variant = 'primary', icon, style }) => {
  const { colors, isDark } = useTheme();

  const getColors = () => {
    switch (variant) {
      case 'primary':
        return { bg: colors.primaryLight, text: colors.primary, border: colors.primary };
      case 'success':
        return { bg: colors.successBg, text: colors.success, border: colors.success };
      case 'warning':
        return { bg: colors.warningBg, text: colors.warning, border: colors.warning };
      case 'danger':
        return { bg: colors.dangerBg, text: colors.danger, border: colors.danger };
      case 'neutral':
      default:
        return { bg: colors.surfaceHover, text: colors.textMuted, border: colors.border };
    }
  };

  const themeColors = getColors();

  return (
    <View
      style={[
        styles.badgeContainer,
        {
          backgroundColor: themeColors.bg,
          borderColor: themeColors.border,
        },
        style,
      ]}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={11}
          color={themeColors.text}
          style={{ marginRight: 4 }}
        />
      )}
      <AppText
        variant="caption"
        weight="bold"
        color={themeColors.text}
        style={{ letterSpacing: 0.3 }}
      >
        {label}
      </AppText>
    </View>
  );
};

export const Chip: React.FC<{
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
}> = ({ label, selected = false, onPress, icon, style }) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      disabled={!onPress}
      style={[
        styles.chipContainer,
        {
          backgroundColor: selected ? colors.primary : colors.surface,
          borderColor: selected ? colors.primary : colors.border,
        },
        style,
      ]}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={14}
          color={selected ? '#FFFFFF' : colors.textMuted}
          style={{ marginRight: 6 }}
        />
      )}
      <AppText
        variant="bodySmall"
        weight={selected ? 'bold' : 'medium'}
        color={selected ? '#FFFFFF' : colors.textMain}
      >
        {label}
      </AppText>
    </TouchableOpacity>
  );
};

export const Divider: React.FC<{
  label?: string;
  style?: ViewStyle;
}> = ({ label, style }) => {
  const { colors } = useTheme();

  if (label) {
    return (
      <View style={[styles.dividerWithLabelRow, style]}>
        <View style={[styles.line, { backgroundColor: colors.border }]} />
        <AppText variant="caption" color={colors.textSubtle} style={styles.dividerLabel}>
          {label}
        </AppText>
        <View style={[styles.line, { backgroundColor: colors.border }]} />
      </View>
    );
  }

  return (
    <View style={[styles.simpleDivider, { backgroundColor: colors.border }, style]} />
  );
};

export const ProgressBar: React.FC<{
  progress: number; // 0 to 100
  color?: string;
  height?: number;
  style?: ViewStyle;
}> = ({ progress, color, height = 8, style }) => {
  const { colors } = useTheme();
  const clamped = Math.min(100, Math.max(0, progress));

  return (
    <View
      style={[
        styles.progressBarTrack,
        {
          height,
          backgroundColor: colors.surfaceHover,
        },
        style,
      ]}
    >
      <View
        style={[
          styles.progressBarFill,
          {
            width: `${clamped}%`,
            backgroundColor: color || colors.primary,
          },
        ]}
      />
    </View>
  );
};

export const RatingStars: React.FC<{
  rating: number; // e.g. 4.8
  totalReviews?: number;
  size?: number;
  style?: ViewStyle;
}> = ({ rating, totalReviews, size = 15, style }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.ratingRow, style]}>
      <Ionicons name="star" size={size} color="#FBBF24" />
      <AppText variant="bodySmall" weight="bold" color={colors.textMain} style={{ marginLeft: 4 }}>
        {rating.toFixed(1)}
      </AppText>
      {totalReviews !== undefined && (
        <AppText variant="caption" color={colors.textMuted} style={{ marginLeft: 4 }}>
          ({totalReviews})
        </AppText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  chipContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  simpleDivider: {
    height: 1,
    width: '100%',
    marginVertical: spacing.md,
  },
  dividerWithLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: spacing.md,
  },
  line: {
    flex: 1,
    height: 1,
  },
  dividerLabel: {
    marginHorizontal: spacing.md,
  },
  progressBarTrack: {
    width: '100%',
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: borderRadius.full,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
