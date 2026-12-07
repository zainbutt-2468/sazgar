import React, { useState } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ImageSourcePropType,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { borderRadius, spacing, shadows } from '../../theme/spacing';
import { AppText } from './Text';

export interface AvatarProps {
  source?: ImageSourcePropType | { uri: string };
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isVerified?: boolean;
  style?: ViewStyle;
}

export const Avatar: React.FC<AvatarProps> = ({
  source,
  name,
  size = 'md',
  isVerified = false,
  style,
}) => {
  const { colors } = useTheme();

  const getDimension = () => {
    switch (size) {
      case 'sm':
        return 34;
      case 'md':
        return 48;
      case 'lg':
        return 64;
      case 'xl':
        return 88;
    }
  };

  const dim = getDimension();
  const initials = name
    ? name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'S';

  return (
    <View style={[{ width: dim, height: dim }, style]}>
      {source ? (
        <Image
          source={source}
          style={{ width: dim, height: dim, borderRadius: dim / 2 }}
          resizeMode="cover"
        />
      ) : (
        <View
          style={[
            styles.initialsAvatar,
            {
              width: dim,
              height: dim,
              borderRadius: dim / 2,
              backgroundColor: colors.primaryLight,
            },
          ]}
        >
          <AppText
            variant={size === 'sm' ? 'caption' : size === 'xl' ? 'h2' : 'label'}
            weight="bold"
            color={colors.primary}
          >
            {initials}
          </AppText>
        </View>
      )}

      {isVerified && (
        <View
          style={[
            styles.verifiedBadge,
            {
              backgroundColor: colors.primary,
              borderColor: colors.surfaceElevated,
              right: -2,
              bottom: -2,
            },
          ]}
        >
          <Ionicons name="checkmark-sharp" size={10} color="#FFFFFF" />
        </View>
      )}
    </View>
  );
};

export const ImagePickerPlaceholder: React.FC<{
  label?: string;
  onPress?: () => void;
  style?: ViewStyle;
}> = ({ label = 'Upload Photo / Work Proof', onPress, style }) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      style={[
        styles.pickerBox,
        {
          borderColor: colors.border,
          backgroundColor: colors.inputBg,
        },
        style,
      ]}
    >
      <View style={[styles.cameraCircle, { backgroundColor: colors.surfaceHover }]}>
        <Ionicons name="camera-outline" size={24} color={colors.primary} />
      </View>
      <AppText variant="bodySmall" weight="medium" color={colors.textMain} style={{ marginTop: 8 }}>
        {label}
      </AppText>
      <AppText variant="caption" color={colors.textMuted}>
        PNG, JPG up to 10MB
      </AppText>
    </TouchableOpacity>
  );
};

export const ImagePlaceholder: React.FC<{
  aspectRatio?: number;
  style?: ViewStyle;
}> = ({ aspectRatio = 16 / 9, style }) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.imagePlaceholder,
        {
          aspectRatio,
          backgroundColor: colors.surfaceHover,
          borderColor: colors.border,
        },
        style,
      ]}
    >
      <Ionicons name="image-outline" size={32} color={colors.textSubtle} />
    </View>
  );
};

export const ImageViewerModal: React.FC<{
  visible: boolean;
  onClose: () => void;
  imageUri: string;
}> = ({ visible, onClose, imageUri }) => {
  const { colors } = useTheme();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={[styles.viewerBackdrop, { backgroundColor: 'rgba(0,0,0,0.92)' }]}>
        <TouchableOpacity style={styles.viewerCloseBtn} onPress={onClose}>
          <Ionicons name="close-circle" size={34} color="#FFFFFF" />
        </TouchableOpacity>
        <Image
          source={{ uri: imageUri }}
          style={styles.viewerImage}
          resizeMode="contain"
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  initialsAvatar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedBadge: {
    position: 'absolute',
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickerBox: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.sm,
  },
  cameraCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlaceholder: {
    width: '100%',
    borderRadius: borderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewerBackdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewerCloseBtn: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 99,
  },
  viewerImage: {
    width: '90%',
    height: '75%',
  },
});
