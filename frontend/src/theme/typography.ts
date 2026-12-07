import { TextStyle, Platform } from 'react-native';

export const fontFamilies = {
  regular: 'MadaniArabic-Regular',
  medium: 'MadaniArabic-Medium',
  semiBold: 'MadaniArabic-SemiBold',
  bold: 'MadaniArabic-Bold',
  black: 'MadaniArabic-Black',
  light: 'MadaniArabic-Light',
};

export type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'bodyLarge'
  | 'bodyMedium'
  | 'bodySmall'
  | 'caption'
  | 'label'
  | 'button';

export const typography: Record<TypographyVariant, TextStyle> = {
  h1: {
    fontFamily: fontFamilies.bold,
    fontSize: 28,
    lineHeight: 36,
    letterSpacing: -0.4,
  },
  h2: {
    fontFamily: fontFamilies.bold,
    fontSize: 22,
    lineHeight: 30,
    letterSpacing: -0.3,
  },
  h3: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 18,
    lineHeight: 25,
    letterSpacing: -0.2,
  },
  bodyLarge: {
    fontFamily: fontFamilies.regular,
    fontSize: 16,
    lineHeight: 24,
  },
  bodyMedium: {
    fontFamily: fontFamilies.regular,
    fontSize: 14,
    lineHeight: 21,
  },
  bodySmall: {
    fontFamily: fontFamilies.regular,
    fontSize: 12.5,
    lineHeight: 18,
  },
  caption: {
    fontFamily: fontFamilies.medium,
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: 0.3,
  },
  label: {
    fontFamily: fontFamilies.medium,
    fontSize: 13.5,
    lineHeight: 18,
  },
  button: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: 0.2,
  },
};
