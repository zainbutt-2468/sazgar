import React from 'react';
import {
  View,
  Modal,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { borderRadius, shadows, spacing } from '../../theme/spacing';
import { AppText } from './Text';
import { Button } from './Button';

export interface ConfirmationDialogProps {
  visible: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  isDestructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  visible,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDestructive = false,
  onConfirm,
  onCancel,
}) => {
  const { colors } = useTheme();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <TouchableWithoutFeedback onPress={onCancel}>
        <View style={[styles.backdrop, { backgroundColor: colors.overlay }]}>
          <TouchableWithoutFeedback>
            <View
              style={[
                styles.dialogCard,
                { backgroundColor: colors.surfaceElevated, borderColor: colors.border },
                shadows.lg,
              ]}
            >
              <AppText variant="h3" weight="bold" style={{ marginBottom: 8 }}>
                {title}
              </AppText>
              <AppText variant="bodyMedium" color={colors.textMuted} style={{ marginBottom: 20, lineHeight: 22 }}>
                {message}
              </AppText>

              <View style={styles.dialogActionsRow}>
                <Button
                  title={cancelText}
                  variant="secondary"
                  size="md"
                  onPress={onCancel}
                  style={{ flex: 1, marginRight: 8 }}
                />
                <Button
                  title={confirmText}
                  variant="primary"
                  size="md"
                  onPress={onConfirm}
                  style={[
                    { flex: 1, marginLeft: 8 },
                    isDestructive && { backgroundColor: colors.danger },
                  ]}
                />
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export interface AlertDialogProps {
  visible: boolean;
  title: string;
  message: string;
  buttonText?: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  onDismiss: () => void;
}

export const AlertDialog: React.FC<AlertDialogProps> = ({
  visible,
  title,
  message,
  buttonText = 'OK',
  type = 'info',
  onDismiss,
}) => {
  const { colors } = useTheme();

  const getIcon = () => {
    switch (type) {
      case 'success':
        return { name: 'checkmark-circle' as const, color: colors.success };
      case 'error':
        return { name: 'alert-circle' as const, color: colors.danger };
      case 'warning':
        return { name: 'warning' as const, color: colors.warning };
      case 'info':
      default:
        return { name: 'information-circle' as const, color: colors.info };
    }
  };

  const iconInfo = getIcon();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onDismiss}>
      <TouchableWithoutFeedback onPress={onDismiss}>
        <View style={[styles.backdrop, { backgroundColor: colors.overlay }]}>
          <TouchableWithoutFeedback>
            <View
              style={[
                styles.dialogCard,
                { backgroundColor: colors.surfaceElevated, borderColor: colors.border },
                shadows.lg,
              ]}
            >
              <View style={{ alignItems: 'center', marginBottom: 14 }}>
                <Ionicons name={iconInfo.name} size={48} color={iconInfo.color} />
              </View>
              <AppText variant="h3" weight="bold" align="center" style={{ marginBottom: 6 }}>
                {title}
              </AppText>
              <AppText
                variant="bodyMedium"
                color={colors.textMuted}
                align="center"
                style={{ marginBottom: 20, lineHeight: 22 }}
              >
                {message}
              </AppText>
              <Button title={buttonText} variant="primary" size="lg" fullWidth onPress={onDismiss} />
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  visible,
  onClose,
  title,
  children,
}) => {
  const { colors } = useTheme();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={[styles.bottomSheetBackdrop, { backgroundColor: colors.overlay }]}>
          <TouchableWithoutFeedback>
            <View
              style={[
                styles.bottomSheetCard,
                { backgroundColor: colors.surfaceElevated, borderColor: colors.border },
                shadows.lg,
              ]}
            >
              {/* Handle bar */}
              <View style={styles.handleContainer}>
                <View style={[styles.sheetHandle, { backgroundColor: colors.border }]} />
              </View>

              {title && (
                <View style={[styles.sheetHeader, { borderBottomColor: colors.borderSubtle }]}>
                  <AppText variant="h3" weight="bold">{title}</AppText>
                  <TouchableOpacity onPress={onClose}>
                    <Ionicons name="close" size={22} color={colors.textMuted} />
                  </TouchableOpacity>
                </View>
              )}

              <View style={styles.sheetBody}>{children}</View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  dialogCard: {
    width: '100%',
    maxWidth: 420,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    padding: spacing.lg,
  },
  dialogActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomSheetBackdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  bottomSheetCard: {
    width: '100%',
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    maxHeight: '85%',
  },
  handleContainer: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  sheetHandle: {
    width: 44,
    height: 5,
    borderRadius: 2.5,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
  },
  sheetBody: {
    padding: spacing.lg,
  },
});
