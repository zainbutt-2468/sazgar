import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { borderRadius, shadows, spacing } from '../../theme/spacing';
import { AppText } from '../ui/Text';
import { Avatar } from '../ui/Media';
import { RatingStars, Badge } from '../ui/Display';

export interface ReviewCardProps {
  reviewerName: string;
  rating: number;
  date: string;
  serviceCategory: string;
  comment: string;
  avatarUri?: string;
  style?: ViewStyle;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({
  reviewerName,
  rating,
  date,
  serviceCategory,
  comment,
  avatarUri,
  style,
}) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surfaceElevated,
          borderColor: colors.border,
        },
        shadows.sm,
        style,
      ]}
    >
      <View style={styles.headerRow}>
        <Avatar
          source={avatarUri ? { uri: avatarUri } : undefined}
          name={reviewerName}
          size="sm"
        />
        <View style={styles.nameCol}>
          <AppText variant="bodySmall" weight="bold" color={colors.textMain}>
            {reviewerName}
          </AppText>
          <AppText variant="caption" color={colors.textMuted}>
            {date} &bull; {serviceCategory}
          </AppText>
        </View>
        <RatingStars rating={rating} size={13} />
      </View>

      <AppText
        variant="bodySmall"
        color={colors.textMain}
        style={{ marginTop: 8, lineHeight: 19 }}
      >
        "{comment}"
      </AppText>

      <View style={styles.verifiedRow}>
        <Badge label="Verified Booking" variant="success" icon="shield-checkmark" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.md,
    borderWidth: 1,
    padding: spacing.md,
    marginVertical: 6,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nameCol: {
    flex: 1,
    marginLeft: 10,
  },
  verifiedRow: {
    marginTop: 10,
    alignItems: 'flex-start',
  },
});
