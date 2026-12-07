import React from 'react';
import { View, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { borderRadius, shadows, spacing } from '../../theme/spacing';
import { AppText } from '../ui/Text';

export interface CategoryCardProps {
  id: string;
  name: string;
  nameUrdu?: string;
  workerCount: number;
  icon: keyof typeof Ionicons.glyphMap;
  selected?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  name,
  nameUrdu,
  workerCount,
  icon,
  selected = false,
  onPress,
  style,
}) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: selected ? colors.primary : colors.surfaceElevated,
          borderColor: selected ? colors.primary : colors.border,
        },
        shadows.sm,
        style,
      ]}
    >
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: selected ? 'rgba(255,255,255,0.2)' : colors.primaryLight,
          },
        ]}
      >
        <Ionicons
          name={icon}
          size={24}
          color={selected ? '#FFFFFF' : colors.primary}
        />
      </View>

      <AppText
        variant="bodyMedium"
        weight="bold"
        align="center"
        color={selected ? '#FFFFFF' : colors.textMain}
        style={{ marginTop: 8 }}
      >
        {name}
      </AppText>

      {nameUrdu && (
        <AppText
          variant="caption"
          align="center"
          color={selected ? 'rgba(255,255,255,0.85)' : colors.textMuted}
          style={{ marginTop: 2 }}
        >
          {nameUrdu}
        </AppText>
      )}

      <AppText
        variant="caption"
        align="center"
        color={selected ? 'rgba(255,255,255,0.7)' : colors.textSubtle}
        style={{ marginTop: 4 }}
      >
        {workerCount} Workers
      </AppText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 105,
    marginRight: spacing.sm,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
