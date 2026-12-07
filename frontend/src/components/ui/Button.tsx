import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
  View,
  StyleProp,
} from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { borderRadius, spacing } from '../../theme/spacing';
import { AppText } from './Text';
import { Loader } from './Loader';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text' | 'icon';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  title?: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  style,
  textStyle,
  fullWidth = false,
}) => {
  const { colors, isDark } = useTheme();

  const getContainerStyle = (): ViewStyle => {
    let base: ViewStyle = {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: borderRadius.md, // 8px standard
      alignSelf: fullWidth ? 'stretch' : 'auto',
    };

    // Sizing: md matches exact 50px height standard across all auth screens
    if (variant === 'icon') {
      const dim = size === 'sm' ? 36 : size === 'md' ? 44 : 52;
      base = {
        ...base,
        width: dim,
        height: dim,
        borderRadius: dim / 2,
        paddingHorizontal: 0,
        paddingVertical: 0,
      };
    } else {
      if (size === 'sm') {
        base = {
          ...base,
          height: 40,
          paddingHorizontal: 14,
          borderRadius: 6,
        };
      } else if (size === 'md') {
        base = {
          ...base,
          height: 50,
          paddingHorizontal: 20,
          borderRadius: 8,
        };
      } else if (size === 'lg') {
        base = {
          ...base,
          height: 56,
          paddingHorizontal: 26,
          borderRadius: 10,
        };
      }
    }

    // Variant
    switch (variant) {
      case 'primary':
        base = {
          ...base,
          backgroundColor: colors.primary,
          shadowColor: colors.primary,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.16,
          shadowRadius: 4,
          elevation: 2,
        };
        break;
      case 'secondary':
        base = {
          ...base,
          backgroundColor: colors.surface,
          borderWidth: 1.2,
          borderColor: colors.border,
        };
        break;
      case 'outline':
        base = {
          ...base,
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          borderColor: colors.primary,
        };
        break;
      case 'text':
        base = {
          ...base,
          backgroundColor: 'transparent',
        };
        break;
      case 'icon':
        base = {
          ...base,
          backgroundColor: colors.surface,
          borderWidth: 1,
          borderColor: colors.border,
        };
        break;
    }

    if (disabled || loading) {
      base = { ...base, opacity: 0.55, shadowOpacity: 0, elevation: 0 };
    }

    return base;
  };

  const getTextColor = (): string => {
    switch (variant) {
      case 'primary':
        return '#FFFFFF';
      case 'secondary':
        return colors.textMain;
      case 'outline':
      case 'text':
        return colors.primary;
      case 'icon':
        return colors.textMain;
      default:
        return '#FFFFFF';
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.82}
      onPress={onPress}
      disabled={disabled || loading}
      style={[getContainerStyle(), style]}
    >
      {loading ? (
        <Loader
          size={size === 'sm' ? 18 : size === 'lg' ? 24 : 20}
          color={getTextColor()}
        />
      ) : (
        <View style={styles.contentRow}>
          {icon && iconPosition === 'left' && <View style={title ? styles.leftIcon : undefined}>{icon}</View>}
          {title && (
            <AppText
              variant="button"
              weight="bold"
              color={getTextColor()}
              style={[
                styles.defaultButtonText,
                size === 'sm' && styles.smButtonText,
                size === 'lg' && styles.lgButtonText,
                textStyle,
              ]}
            >
              {title}
            </AppText>
          )}
          {icon && iconPosition === 'right' && <View style={title ? styles.rightIcon : undefined}>{icon}</View>}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  defaultButtonText: {
    fontSize: 15.5,
    letterSpacing: 0.2,
    textAlign: 'center',
    includeFontPadding: false,
  },
  smButtonText: {
    fontSize: 13.5,
  },
  lgButtonText: {
    fontSize: 17,
  },
  leftIcon: {
    marginRight: spacing.sm,
  },
  rightIcon: {
    marginLeft: spacing.sm,
  },
});

export default Button;
