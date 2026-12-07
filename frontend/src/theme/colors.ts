export interface ThemeColors {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  primaryGlow: string;

  background: string;
  surface: string;
  surfaceElevated: string;
  surfaceHover: string;
  overlay: string;

  border: string;
  borderSubtle: string;
  borderFocus: string;

  textMain: string;
  textMuted: string;
  textSubtle: string;
  textInverse: string;

  success: string;
  successBg: string;
  warning: string;
  warningBg: string;
  danger: string;
  dangerBg: string;
  info: string;
  infoBg: string;

  inputBg: string;
  cardBg: string;
}

export const lightColors: ThemeColors = {
  primary: '#E11D2E', // Sazgar Brand Red
  primaryDark: '#C81E28', // Sazgar Dark Red
  primaryLight: '#FEE2E2',
  primaryGlow: 'rgba(225, 29, 46, 0.25)',

  background: '#FFFFFF', // Pure Light White
  surface: '#F9FAFB',
  surfaceElevated: '#FFFFFF',
  surfaceHover: '#F3F4F6',
  overlay: 'rgba(17, 24, 39, 0.65)',

  border: '#E5E7EB',
  borderSubtle: '#F3F4F6',
  borderFocus: '#E11D2E',

  textMain: '#111827',
  textMuted: '#6B7280',
  textSubtle: '#9CA3AF',
  textInverse: '#FFFFFF',

  success: '#08C94F',
  successBg: '#ECFDF5',
  warning: '#F59E0B',
  warningBg: '#FFFBEB',
  danger: '#EF4444',
  dangerBg: '#FEF2F2',
  info: '#3B82F6',
  infoBg: '#EFF6FF',

  inputBg: '#F9FAFB',
  cardBg: '#FFFFFF',
};

export const darkColors: ThemeColors = {
  primary: '#E11D2E', // Sazgar Brand Red
  primaryDark: '#C81E28', // Sazgar Dark Red
  primaryLight: 'rgba(225, 29, 46, 0.2)',
  primaryGlow: 'rgba(225, 29, 46, 0.45)',

  background: '#121212', // Pure Neutral Deep Dark Gray
  surface: '#1E1E1E', // Neutral Dark Gray Surface
  surfaceElevated: '#262626',
  surfaceHover: '#303030',
  overlay: 'rgba(0, 0, 0, 0.75)',

  border: '#333333', // Neutral Dark Gray Border
  borderSubtle: '#222222',
  borderFocus: '#E11D2E',

  textMain: '#F5F5F5',
  textMuted: '#9E9E9E',
  textSubtle: '#757575',
  textInverse: '#121212',

  success: '#34D399',
  successBg: 'rgba(52, 211, 153, 0.15)',
  warning: '#FBBF24',
  warningBg: 'rgba(251, 191, 36, 0.15)',
  danger: '#F87171',
  dangerBg: 'rgba(248, 113, 113, 0.15)',
  info: '#60A5FA',
  infoBg: 'rgba(96, 165, 250, 0.15)',

  inputBg: '#262626',
  cardBg: '#1E1E1E',
};
