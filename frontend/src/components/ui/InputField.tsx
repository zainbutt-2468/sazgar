import React, { useState } from 'react';
import {
  View,
  TextInput,
  Image,
  StyleSheet,
  TextInputProps,
  ViewStyle,
  TextStyle,
  TouchableOpacity,
  StyleProp,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { borderRadius, spacing } from '../../theme/spacing';
import { AppText } from './Text';

export interface BaseInputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
}

export const TextInputField: React.FC<BaseInputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  inputStyle,
  ...props
}) => {
  const { colors } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <AppText variant="label" weight="medium" style={styles.label}>
          {label}
        </AppText>
      )}

      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: colors.inputBg,
            borderColor: error
              ? colors.danger
              : isFocused
              ? colors.primary
              : colors.border,
            borderWidth: isFocused ? 1.5 : 1,
          },
        ]}
      >
        {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}

        <TextInput
          placeholderTextColor={colors.textSubtle}
          style={[
            styles.input,
            { color: colors.textMain },
            inputStyle,
          ]}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />

        {rightIcon && (
          <TouchableOpacity
            disabled={!onRightIconPress}
            onPress={onRightIconPress}
            style={styles.iconRight}
          >
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>

      {error ? (
        <AppText variant="caption" color={colors.danger} style={styles.messageText}>
          {error}
        </AppText>
      ) : helperText ? (
        <AppText variant="caption" color={colors.textMuted} style={styles.messageText}>
          {helperText}
        </AppText>
      ) : null}
    </View>
  );
};

export const PhoneInputField: React.FC<BaseInputProps> = ({
  label = 'Mobile Number',
  ...props
}) => {
  const { colors } = useTheme();

  return (
    <TextInputField
      label={label}
      keyboardType="phone-pad"
      placeholder="300 1234567"
      leftIcon={
        <View style={styles.phonePrefixRow}>
          <Image
            source={require('../../../assets/icons/pakistan-flag.png')}
            style={styles.flagIcon}
            resizeMode="cover"
          />
          <AppText variant="bodySmall" weight="bold">+92</AppText>
          <View style={[styles.verticalDivider, { backgroundColor: colors.border }]} />
        </View>
      }
      {...props}
    />
  );
};

export const PasswordInputField: React.FC<BaseInputProps> = ({
  label = 'Password',
  ...props
}) => {
  const { colors } = useTheme();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <TextInputField
      label={label}
      secureTextEntry={!showPassword}
      placeholder="••••••••"
      rightIcon={
        <Ionicons
          name={showPassword ? 'eye-off-outline' : 'eye-outline'}
          size={20}
          color={colors.textMuted}
        />
      }
      onRightIconPress={() => setShowPassword((prev) => !prev)}
      {...props}
    />
  );
};

export const SearchInputField: React.FC<BaseInputProps> = ({
  placeholder = 'Search workers, categories, services...',
  value,
  onChangeText,
  ...props
}) => {
  const { colors } = useTheme();

  return (
    <TextInputField
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      leftIcon={
        <Ionicons name="search-outline" size={18} color={colors.primary} />
      }
      rightIcon={
        value && value.length > 0 ? (
          <Ionicons name="close-circle" size={18} color={colors.textSubtle} />
        ) : undefined
      }
      onRightIconPress={() => onChangeText && onChangeText('')}
      containerStyle={styles.searchContainer}
      inputStyle={styles.searchInput}
      {...props}
    />
  );
};

export const TextareaField: React.FC<BaseInputProps & { rows?: number }> = ({
  label,
  rows = 4,
  inputStyle,
  ...props
}) => {
  return (
    <TextInputField
      label={label}
      multiline
      numberOfLines={rows}
      inputStyle={[
        styles.textareaInput,
        { minHeight: rows * 24 },
        inputStyle,
      ]}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.xs + 2,
    width: '100%',
  },
  label: {
    marginBottom: spacing.xs,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    minHeight: 48,
  },
  input: {
    flex: 1,
    fontSize: 14.5,
    paddingVertical: 10,
    fontWeight: '500',
  },
  iconLeft: {
    marginRight: spacing.sm,
  },
  iconRight: {
    marginLeft: spacing.sm,
  },
  messageText: {
    marginTop: spacing.xs,
    marginLeft: 2,
  },
  phonePrefixRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flagIcon: {
    width: 22,
    height: 15,
    borderRadius: 3,
    marginRight: 6,
  },
  verticalDivider: {
    width: 1,
    height: 20,
    marginHorizontal: 8,
  },
  searchContainer: {
    marginVertical: spacing.xs,
  },
  searchInput: {
    fontSize: 14,
  },
  textareaInput: {
    textAlignVertical: 'top',
    paddingVertical: 10,
  },
});
