import React, { useMemo } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from '../ui/Text';
import { useTheme } from '../../theme/ThemeContext';

export interface AvatarPickerModalProps {
  visible: boolean;
  role: 'customer' | 'worker';
  selectedAvatarKey: string;
  customAvatarUri: string | null;
  onSelectPreset: (key: string) => void;
  onPressUploadPhoto: () => void;
  onClose: () => void;
}

export const AvatarPickerModal: React.FC<AvatarPickerModalProps> = ({
  visible,
  role,
  selectedAvatarKey,
  customAvatarUri,
  onSelectPreset,
  onPressUploadPhoto,
  onClose,
}) => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const presets = useMemo(() => {
    if (role === 'worker') {
      return [
        {
          key: 'worker',
          title: 'Worker 3D',
          source: require('../../../assets/icons/worker.png'),
        },
        {
          key: 'default',
          title: 'Default Avatar',
          source: require('../../../assets/icons/user-default.png'),
        },
      ];
    }
    return [
      {
        key: 'customer',
        title: 'Customer 3D',
        source: require('../../../assets/icons/customer.png'),
      },
      {
        key: 'default',
        title: 'Default Avatar',
        source: require('../../../assets/icons/user-default.png'),
      },
    ];
  }, [role]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback>
            <View
              style={[
                styles.modalSheet,
                { paddingBottom: insets.bottom > 0 ? insets.bottom + 16 : 24 },
              ]}
            >
              {/* Sheet Handle */}
              <View style={styles.handleBar} />

              {/* Header */}
              <View style={styles.modalHeader}>
                <View>
                  <AppText variant="h3" weight="bold" color="#111827">
                    Choose Profile Photo
                  </AppText>
                  <AppText variant="caption" color="#6B7280" style={{ marginTop: 2 }}>
                    Pick an avatar or upload your own photo
                  </AppText>
                </View>

                <TouchableOpacity
                  onPress={onClose}
                  style={styles.modalCloseBtn}
                  activeOpacity={0.7}
                >
                  <Ionicons name="close" size={20} color="#6B7280" />
                </TouchableOpacity>
              </View>

              {/* Preset Section Label */}
              <AppText
                variant="caption"
                weight="semiBold"
                color="#6B7280"
                style={styles.sectionLabel}
              >
                {role === 'worker' ? 'Worker 3D Avatars' : 'Customer 3D Avatars'}
              </AppText>

              {/* Presets Grid with Red Selected State */}
              <View style={styles.avatarRow}>
                {presets.map((item) => {
                  const isSelected = !customAvatarUri && selectedAvatarKey === item.key;
                  return (
                    <TouchableOpacity
                      key={item.key}
                      activeOpacity={0.8}
                      onPress={() => onSelectPreset(item.key)}
                      style={[
                        styles.avatarItem,
                        isSelected && [
                          styles.avatarItemActive,
                          {
                            borderColor: colors.primary,
                            backgroundColor: `${colors.primary}0D`,
                          },
                        ],
                      ]}
                    >
                      <Image
                        source={item.source}
                        style={styles.avatarItemImg}
                        resizeMode="contain"
                      />
                      <AppText
                        variant="caption"
                        weight={isSelected ? 'bold' : 'medium'}
                        color={isSelected ? colors.primary : '#374151'}
                        style={{ marginTop: 8 }}
                      >
                        {item.title}
                      </AppText>
                      {isSelected && (
                        <View style={[styles.activeBadge, { backgroundColor: colors.primary }]}>
                          <Ionicons name="checkmark" size={10} color="#FFFFFF" />
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Previous Style Clean Upload Card */}
              <View style={styles.uploadSection}>
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={onPressUploadPhoto}
                  style={styles.uploadBtn}
                >
                  <View
                    style={[
                      styles.uploadIconWrap,
                      { backgroundColor: `${colors.primary}12` },
                    ]}
                  >
                    <Image
                      source={require('../../../assets/icons/icon-upload.png')}
                      style={[styles.uploadIconImg, { tintColor: colors.primary }]}
                      resizeMode="contain"
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <AppText variant="bodyMedium" weight="semiBold" color="#111827">
                      Upload Your Own Photo
                    </AppText>
                    <AppText variant="caption" color="#6B7280" style={{ marginTop: 2 }}>
                      Select a picture from your gallery
                    </AppText>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingTop: 12,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
  },
  handleBar: {
    width: 44,
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 14,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  modalCloseBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionLabel: {
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 10,
  },
  avatarRow: {
    flexDirection: 'row',
    gap: 14,
  },
  avatarItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    backgroundColor: '#FAFAFA',
    position: 'relative',
  },
  avatarItemActive: {
    borderWidth: 2,
  },
  avatarItemImg: {
    width: 58,
    height: 58,
  },
  activeBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadSection: {
    marginTop: 18,
  },
  uploadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
  },
  uploadIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  uploadIconImg: {
    width: 22,
    height: 22,
  },
});
