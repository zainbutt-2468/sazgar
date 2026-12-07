import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  ViewStyle,
  StyleProp,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from '../ui/Text';
import { useTheme } from '../../theme/ThemeContext';

export interface PhotoUploadCardProps {
  imageUri?: string | null;
  onPressUpload: () => void;
  onRemove?: () => void;
  title?: string;
  subtitle?: string;
  uploadButtonText?: string;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  compact?: boolean;
}

export const PhotoUploadCard: React.FC<PhotoUploadCardProps> = ({
  imageUri,
  onPressUpload,
  onRemove,
  title = 'Upload Your Photo',
  subtitle = 'PNG, JPG or WEBP (Max 5MB)',
  uploadButtonText = 'Choose from Gallery',
  loading = false,
  disabled = false,
  style,
  compact = false,
}) => {
  const { colors } = useTheme();

  if (imageUri) {
    return (
      <View style={[styles.cardContainer, styles.cardSelected, style]}>
        <View style={styles.selectedRow}>
          <View style={styles.imageWrapper}>
            <Image
              source={{ uri: imageUri }}
              style={styles.selectedImage}
              resizeMode="cover"
            />
            <View style={styles.successBadge}>
              <Ionicons name="checkmark" size={12} color="#FFFFFF" />
            </View>
          </View>

          <View style={styles.selectedMeta}>
            <AppText variant="bodyMedium" weight="semiBold" color="#111827">
              Photo Selected
            </AppText>
            <AppText variant="caption" color="#6B7280" style={{ marginTop: 2 }}>
              Ready to save or customize
            </AppText>

            <View style={styles.selectedActionRow}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={onPressUpload}
                disabled={disabled || loading}
                style={[styles.smallBtn, { borderColor: colors.primary }]}
              >
                <AppText
                  variant="caption"
                  weight="semiBold"
                  color={colors.primary}
                >
                  Change Photo
                </AppText>
              </TouchableOpacity>

              {onRemove && (
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={onRemove}
                  disabled={disabled || loading}
                  style={[styles.smallBtn, styles.removeBtn]}
                >
                  <AppText
                    variant="caption"
                    weight="medium"
                    color="#EF4444"
                  >
                    Remove
                  </AppText>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </View>
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.82}
      onPress={onPressUpload}
      disabled={disabled || loading}
      style={[
        styles.cardContainer,
        compact ? styles.cardCompact : styles.cardDefault,
        disabled && styles.cardDisabled,
        style,
      ]}
    >
      <View style={styles.contentWrap}>
        <View
          style={[
            styles.iconCircle,
            { backgroundColor: `${colors.primary}12` },
          ]}
        >
          {loading ? (
            <ActivityIndicator size="small" color={colors.primary} />
          ) : (
            <Image
              source={require('../../../assets/icons/icon-upload.png')}
              style={[styles.cloudIcon, { tintColor: colors.primary }]}
              resizeMode="contain"
            />
          )}
        </View>

        <View style={styles.textWrap}>
          <AppText
            variant={compact ? 'bodyMedium' : 'h3'}
            weight="semiBold"
            color="#111827"
          >
            {title}
          </AppText>
          <AppText
            variant="caption"
            color="#6B7280"
            style={{ marginTop: compact ? 2 : 4 }}
          >
            {subtitle}
          </AppText>
        </View>

        <View
          style={[
            styles.ctaPill,
            { backgroundColor: `${colors.primary}15` },
          ]}
        >
          <AppText
            variant="caption"
            weight="semiBold"
            color={colors.primary}
          >
            {uploadButtonText}
          </AppText>
          <Ionicons
            name="arrow-forward"
            size={13}
            color={colors.primary}
            style={{ marginLeft: 4 }}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
    overflow: 'hidden',
  },
  cardDefault: {
    paddingVertical: 18,
    paddingHorizontal: 16,
  },
  cardCompact: {
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  cardSelected: {
    borderStyle: 'solid',
    borderColor: '#E5E7EB',
    backgroundColor: '#FAFAFA',
    padding: 14,
  },
  cardDisabled: {
    opacity: 0.6,
  },
  contentWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  cloudIcon: {
    width: 24,
    height: 24,
  },
  textWrap: {
    alignItems: 'center',
    marginBottom: 12,
  },
  ctaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  selectedRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageWrapper: {
    position: 'relative',
  },
  selectedImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F3F4F6',
  },
  successBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#E11D2E',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  selectedMeta: {
    flex: 1,
    marginLeft: 14,
  },
  selectedActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 8,
  },
  smallBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    backgroundColor: '#FFFFFF',
  },
  removeBtn: {
    borderColor: '#FECACA',
    backgroundColor: '#FEF2F2',
  },
});
