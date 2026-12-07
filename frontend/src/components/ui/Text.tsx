import React from 'react';
import {
  Text as RNText,
  TextProps as RNTextProps,
  StyleSheet,
  TextStyle,
  StyleProp,
} from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { typography, TypographyVariant, fontFamilies } from '../../theme/typography';

export interface AppTextProps extends RNTextProps {
  variant?: TypographyVariant;
  color?: string;
  weight?: 'regular' | 'medium' | 'semiBold' | 'bold' | 'black' | 'light';
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
  style?: StyleProp<TextStyle>;
}

export const AppText: React.FC<AppTextProps> = ({
  children,
  variant = 'bodyMedium',
  color,
  weight,
  align,
  style,
  ...props
}) => {
  const { colors } = useTheme();
  const { isRTL } = useLanguage();

  const variantStyle = typography[variant];

  const computedStyle: TextStyle = {
    ...variantStyle,
    color: color || colors.textMain,
    textAlign: align ? align : isRTL ? 'right' : 'left',
    ...(weight ? { fontFamily: fontFamilies[weight] } : {}),
  };

  return (
    <RNText style={[computedStyle, style]} {...props}>
      {children}
    </RNText>
  );
};
