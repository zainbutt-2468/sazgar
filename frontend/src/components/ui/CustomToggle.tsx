import React, { useEffect, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
  Platform,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from './Text';
import { spacing } from '../../theme/spacing';

export interface CustomToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  labelPosition?: 'left' | 'right';
  disabled?: boolean;
  style?: ViewStyle;
}

export const CustomToggle: React.FC<CustomToggleProps> = ({
  checked,
  onChange,
  label,
  labelPosition = 'left',
  disabled = false,
  style,
}) => {
  const { colors, isDark } = useTheme();
  const { isRTL } = useLanguage();

  // Animated value for smooth 0.4s transition on native
  const animValue = useRef(new Animated.Value(checked ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animValue, {
      toValue: checked ? 1 : 0,
      duration: 400,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: false,
    }).start();
  }, [checked, animValue]);

  // Interpolated colors and translation matching the user's exact CSS
  // Width: ~58px, Height: ~34px, Knob: ~24px, Travel: ~24px
  const translateX = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [4, 28],
  });

  const backgroundColor = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [isDark ? '#1F2937' : '#FFFFFF', '#E11D2E'],
  });

  const borderColor = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [isDark ? '#4B5563' : '#ADB5BD', '#E11D2E'],
  });

  const knobColor = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [isDark ? '#9CA3AF' : '#ADB5BD', '#FFFFFF'],
  });

  const handleToggle = () => {
    if (!disabled) {
      onChange(!checked);
    }
  };

  const renderToggle = () => {
    if (Platform.OS === 'web') {
      return (
        <View
          style={[
            styles.webContainer,
            { transform: [{ scaleX: isRTL ? -1 : 1 }] },
          ]}
        >
          <label className="sazgar-switch" style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}>
            <input
              type="checkbox"
              checked={checked}
              disabled={disabled}
              onChange={(e) => onChange(e.target.checked)}
            />
            <span className="sazgar-slider" />
          </label>

          {/* Inject exact requested CSS into the DOM for Web */}
          {React.createElement('style', {
            dangerouslySetInnerHTML: {
              __html: `
                .sazgar-switch {
                  font-size: 17px;
                  position: relative;
                  display: inline-block;
                  width: 3.5em;
                  height: 2em;
                  cursor: pointer;
                  -webkit-tap-highlight-color: transparent;
                }
                .sazgar-switch input {
                  opacity: 0;
                  width: 0;
                  height: 0;
                  position: absolute;
                }
                .sazgar-slider {
                  position: absolute;
                  cursor: pointer;
                  inset: 0;
                  background-color: ${isDark ? '#1F2937' : '#fff'};
                  border: 1px solid ${isDark ? '#4B5563' : '#adb5bd'};
                  border-radius: 30px;
                  transition: background-color 0.4s ease-in-out, border-color 0.4s ease-in-out;
                }
                .sazgar-slider::before {
                  position: absolute;
                  content: "";
                  height: 1.4em;
                  width: 1.4em;
                  left: 0.27em;
                  bottom: 0.25em;
                  border-radius: 20px;
                  background-color: ${isDark ? '#9CA3AF' : '#adb5bd'};
                  transform: translateX(0);
                  transition: transform 0.4s ease-in-out, background-color 0.4s ease-in-out;
                }
                .sazgar-switch input:checked + .sazgar-slider {
                  background-color: #E11D2E;
                  border-color: #E11D2E;
                }
                .sazgar-switch input:checked + .sazgar-slider::before {
                  transform: translateX(1.4em);
                  background-color: #fff;
                }
                .sazgar-switch input:focus-visible + .sazgar-slider {
                  box-shadow: 0 0 0 3px rgba(225, 29, 46, 0.2);
                }
                @media (prefers-reduced-motion: reduce) {
                  .sazgar-slider,
                  .sazgar-slider::before {
                    transition: none;
                  }
                }
              `,
            },
          })}
        </View>
      );
    }

    // Native Animated Implementation
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={handleToggle}
        disabled={disabled}
      >
        <Animated.View
          style={[
            styles.nativeTrack,
            {
              backgroundColor,
              borderColor,
              opacity: disabled ? 0.5 : 1,
              transform: [{ scaleX: isRTL ? -1 : 1 }],
            },
          ]}
        >
          <Animated.View
            style={[
              styles.nativeKnob,
              {
                backgroundColor: knobColor,
                transform: [{ translateX }],
              },
            ]}
          />
        </Animated.View>
      </TouchableOpacity>
    );
  };

  if (label) {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handleToggle}
        disabled={disabled}
        style={[styles.containerWithLabel, style]}
      >
        {labelPosition === 'left' && (
          <AppText
            variant="bodyMedium"
            weight="medium"
            color={colors.textMain}
            style={{ flex: 1, marginRight: spacing.md }}
          >
            {label}
          </AppText>
        )}

        {renderToggle()}

        {labelPosition === 'right' && (
          <AppText
            variant="bodyMedium"
            weight="medium"
            color={colors.textMain}
            style={{ flex: 1, marginLeft: spacing.md }}
          >
            {label}
          </AppText>
        )}
      </TouchableOpacity>
    );
  }

  return <View style={style}>{renderToggle()}</View>;
};

const styles = StyleSheet.create({
  webContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerWithLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs + 2,
    width: '100%',
  },
  nativeTrack: {
    width: 58,
    height: 34,
    borderRadius: 20,
    borderWidth: 1,
    justifyContent: 'center',
  },
  nativeKnob: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
});
