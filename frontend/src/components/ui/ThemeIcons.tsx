import React from 'react';
import { Image } from 'react-native';
import { ThemeMode } from '../../theme/ThemeContext';

interface ThemeIconProps {
  size?: number;
  color?: string;
}

export const LightModeIcon: React.FC<ThemeIconProps> = ({ size = 25, color = '#1F1F1F' }) => (
  <Image
    source={require('../../../assets/icons/theme-light.png')}
    style={{ width: size, height: size, tintColor: color }}
    resizeMode="contain"
  />
);

export const DarkModeIcon: React.FC<ThemeIconProps> = ({ size = 25, color = '#1F1F1F' }) => (
  <Image
    source={require('../../../assets/icons/theme-dark.png')}
    style={{ width: size, height: size, tintColor: color }}
    resizeMode="contain"
  />
);

export const ContrastModeIcon: React.FC<ThemeIconProps> = ({ size = 25, color = '#1F1F1F' }) => (
  <Image
    source={require('../../../assets/icons/theme-system.png')}
    style={{ width: size, height: size, tintColor: color }}
    resizeMode="contain"
  />
);

export const AppThemeIcon: React.FC<{ mode: ThemeMode; size?: number; color?: string }> = ({
  mode,
  size = 25,
  color = '#1F1F1F',
}) => {
  if (mode === 'dark') {
    return <DarkModeIcon size={size} color={color} />;
  }
  if (mode === 'light') {
    return <LightModeIcon size={size} color={color} />;
  }
  return <ContrastModeIcon size={size} color={color} />;
};
