import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Switch as RNSwitch,
  Modal,
  FlatList,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { borderRadius, shadows, spacing } from '../../theme/spacing';
import { AppText } from './Text';
export { CustomToggle } from './CustomToggle';

export interface CheckboxProps {
  checked: boolean;
  onToggle: () => void;
  label?: string;
  disabled?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onToggle,
  label,
  disabled = false,
}) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onToggle}
      disabled={disabled}
      style={styles.selectionRow}
    >
      <View
        style={[
          styles.checkboxBox,
          {
            backgroundColor: checked ? colors.primary : colors.inputBg,
            borderColor: checked ? colors.primary : colors.border,
            opacity: disabled ? 0.5 : 1,
          },
        ]}
      >
        {checked && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
      </View>
      {label && (
        <AppText variant="bodyMedium" color={colors.textMain} style={styles.selectionLabel}>
          {label}
        </AppText>
      )}
    </TouchableOpacity>
  );
};

export interface RadioButtonProps {
  selected: boolean;
  onSelect: () => void;
  label?: string;
  disabled?: boolean;
}

export const RadioButton: React.FC<RadioButtonProps> = ({
  selected,
  onSelect,
  label,
  disabled = false,
}) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onSelect}
      disabled={disabled}
      style={styles.selectionRow}
    >
      <View
        style={[
          styles.radioCircle,
          {
            borderColor: selected ? colors.primary : colors.border,
            backgroundColor: colors.inputBg,
            opacity: disabled ? 0.5 : 1,
          },
        ]}
      >
        {selected && (
          <View style={[styles.radioDot, { backgroundColor: colors.primary }]} />
        )}
      </View>
      {label && (
        <AppText variant="bodyMedium" color={colors.textMain} style={styles.selectionLabel}>
          {label}
        </AppText>
      )}
    </TouchableOpacity>
  );
};

export interface SwitchToggleProps {
  value: boolean;
  onValueChange: (val: boolean) => void;
  label?: string;
  disabled?: boolean;
}

export const SwitchToggle: React.FC<SwitchToggleProps> = ({
  value,
  onValueChange,
  label,
  disabled = false,
}) => {
  const { colors } = useTheme();

  return (
    <View style={styles.switchRow}>
      {label && (
        <AppText variant="bodyMedium" weight="medium" color={colors.textMain}>
          {label}
        </AppText>
      )}
      <RNSwitch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        trackColor={{ false: colors.border, true: colors.primaryLight }}
        thumbColor={value ? colors.primary : '#FFFFFF'}
      />
    </View>
  );
};

export interface DropdownOption {
  label: string;
  value: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

export interface DropdownPickerProps {
  label?: string;
  placeholder?: string;
  options: DropdownOption[];
  selectedValue?: string;
  onSelect: (val: string) => void;
  containerStyle?: ViewStyle;
}

export const DropdownPicker: React.FC<DropdownPickerProps> = ({
  label,
  placeholder = 'Select option',
  options,
  selectedValue,
  onSelect,
  containerStyle,
}) => {
  const { colors } = useTheme();
  const [modalOpen, setModalOpen] = useState(false);

  const selectedOption = options.find((o) => o.value === selectedValue);

  return (
    <View style={[styles.dropdownContainer, containerStyle]}>
      {label && (
        <AppText variant="label" weight="medium" style={{ marginBottom: spacing.xs }}>
          {label}
        </AppText>
      )}

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => setModalOpen(true)}
        style={[
          styles.dropdownTrigger,
          {
            backgroundColor: colors.inputBg,
            borderColor: colors.border,
          },
        ]}
      >
        <AppText
          variant="bodyMedium"
          color={selectedOption ? colors.textMain : colors.textSubtle}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </AppText>
        <Ionicons name="chevron-down" size={18} color={colors.textMuted} />
      </TouchableOpacity>

      <Modal visible={modalOpen} transparent animationType="fade" onRequestClose={() => setModalOpen(false)}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setModalOpen(false)}
          style={[styles.modalBackdrop, { backgroundColor: colors.overlay }]}
        >
          <View style={[styles.optionsCard, { backgroundColor: colors.surfaceElevated, borderColor: colors.border }]}>
            <View style={[styles.optionsHeader, { borderBottomColor: colors.borderSubtle }]}>
              <AppText variant="label" weight="bold">{label || placeholder}</AppText>
              <TouchableOpacity onPress={() => setModalOpen(false)}>
                <Ionicons name="close" size={20} color={colors.textMuted} />
              </TouchableOpacity>
            </View>

            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => {
                const isItemActive = item.value === selectedValue;
                return (
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => {
                      onSelect(item.value);
                      setModalOpen(false);
                    }}
                    style={[
                      styles.optionRow,
                      isItemActive && { backgroundColor: colors.primaryLight },
                    ]}
                  >
                    {item.icon && (
                      <Ionicons
                        name={item.icon}
                        size={18}
                        color={isItemActive ? colors.primary : colors.textMuted}
                        style={{ marginRight: 10 }}
                      />
                    )}
                    <AppText
                      variant="bodyMedium"
                      weight={isItemActive ? 'bold' : 'regular'}
                      color={isItemActive ? colors.primary : colors.textMain}
                      style={{ flex: 1 }}
                    >
                      {item.label}
                    </AppText>
                    {isItemActive && (
                      <Ionicons name="checkmark" size={18} color={colors.primary} />
                    )}
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  selectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.xs,
  },
  checkboxBox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  selectionLabel: {
    marginLeft: 10,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs + 2,
  },
  dropdownContainer: {
    marginVertical: spacing.xs + 2,
    width: '100%',
  },
  dropdownTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    minHeight: 48,
  },
  modalBackdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  optionsCard: {
    width: '100%',
    maxWidth: 420,
    maxHeight: 380,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    overflow: 'hidden',
    ...shadows.lg,
  },
  optionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderBottomWidth: 1,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: spacing.md,
  },
});
