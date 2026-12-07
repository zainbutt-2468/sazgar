import { useEffect } from 'react';
import { Platform, AppState, AppStateStatus, Keyboard } from 'react-native';
import * as NavigationBar from 'expo-navigation-bar';

export interface NavBarConfig {
  backgroundColor: string;
  buttonStyle?: 'light' | 'dark';
}

// Current active configuration across the app
let activeNavBarConfig: NavBarConfig = {
  backgroundColor: '#DC2626',
  buttonStyle: 'light',
};

/**
 * Determines whether a given hex color is dark, requiring light (white) buttons/icons
 */
function isColorDark(hexColor: string): boolean {
  const cleanHex = hexColor.replace('#', '');
  if (cleanHex.length === 6) {
    const r = parseInt(cleanHex.substring(0, 2), 16);
    const g = parseInt(cleanHex.substring(2, 4), 16);
    const b = parseInt(cleanHex.substring(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance < 0.6; // Dark colors (<0.6) need light buttons
  }
  return false;
}

/**
 * Centralized function to set Android system navigation bar styling.
 * Safely handles edge-to-edge mode, standard mode, button styling, and border colors.
 */
export async function setScreenNavBar(
  backgroundColor: string = '#FFFFFF',
  buttonStyle?: 'light' | 'dark'
) {
  if (Platform.OS !== 'android') return;

  const resolvedButtonStyle: 'light' | 'dark' =
    buttonStyle || (isColorDark(backgroundColor) ? 'light' : 'dark');

  activeNavBarConfig = {
    backgroundColor,
    buttonStyle: resolvedButtonStyle,
  };

  try {
    NavigationBar.setStyle(resolvedButtonStyle);
  } catch (e) {}

  try {
    const navAny = NavigationBar as any;
    if (typeof navAny.setBackgroundColorAsync === 'function') {
      await navAny.setBackgroundColorAsync(backgroundColor);
    }
  } catch (e) {}

  try {
    const navAny = NavigationBar as any;
    if (typeof navAny.setBorderColorAsync === 'function') {
      await navAny.setBorderColorAsync(backgroundColor);
    }
  } catch (e) {}
}

/**
 * Re-applies the current active navigation bar configuration.
 */
export function reapplyActiveNavBar() {
  if (Platform.OS !== 'android') return;
  setScreenNavBar(activeNavBarConfig.backgroundColor, activeNavBarConfig.buttonStyle);
}

// Lifecycle listener: re-apply whenever app resumes from background or minimization
AppState.addEventListener('change', (nextState: AppStateStatus) => {
  if (nextState === 'active') {
    reapplyActiveNavBar();
  }
});

// Keyboard listeners: re-apply when soft keyboard closes or opens
Keyboard.addListener('keyboardDidHide', () => {
  reapplyActiveNavBar();
});

Keyboard.addListener('keyboardDidShow', () => {
  reapplyActiveNavBar();
});

/**
 * Hook to automatically maintain custom Navigation Bar styling for any screen
 */
export function useScreenNavBar(
  backgroundColor: string = '#FFFFFF',
  buttonStyle?: 'light' | 'dark'
) {
  useEffect(() => {
    // 1. Set immediately on mount or when props change
    setScreenNavBar(backgroundColor, buttonStyle);

    // 2. Also reapply on short delay to ensure Android window decor has finished layout
    const timer = setTimeout(() => {
      setScreenNavBar(backgroundColor, buttonStyle);
    }, 150);

    return () => {
      clearTimeout(timer);
    };
  }, [backgroundColor, buttonStyle]);
}

export default {
  setScreenNavBar,
  useScreenNavBar,
  reapplyActiveNavBar,
};
