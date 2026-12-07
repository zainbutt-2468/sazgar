import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  useWindowDimensions,
  StatusBar,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';

export interface AuthHeaderProps {
  onBack?: () => void;
  showBack?: boolean;
  rightElement?: React.ReactNode;
}

export const AuthHeader: React.FC<AuthHeaderProps> = ({
  onBack,
  showBack = true,
  rightElement,
}) => {
  const { colors, isDark } = useTheme();
  const { isRTL } = useLanguage();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  // Balanced logo sizing
  const isTablet = width > 550;
  const logoWidth = isTablet ? 170 : 135;
  const logoHeight = logoWidth / 2.76;

  const topPadding = Math.max(
    insets.top,
    Platform.OS === 'android' ? (StatusBar.currentHeight || 24) : 44
  ) + 2;

  return (
    <View
      style={[
        styles.headerContainer,
        {
          paddingTop: topPadding,
          flexDirection: isRTL ? 'row-reverse' : 'row',
        },
      ]}
    >
      {/* Left Column: Open Back Button (in RTL it displays on the right side) */}
      <View style={[styles.sideCol, styles.leftCol]}>
        {showBack && onBack ? (
          <TouchableOpacity
            activeOpacity={0.65}
            onPress={onBack}
            style={styles.openBackButton}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <Ionicons
              name={isRTL ? 'arrow-forward' : 'arrow-back'}
              size={24}
              color={colors.textMain}
            />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Center Column: Perfectly Centered Sazgar Logo */}
      <View style={styles.centerCol}>
        <Image
          source={require('../../../assets/logo/logo.png')}
          style={{ width: logoWidth, height: logoHeight }}
          resizeMode="contain"
        />
      </View>

      {/* Right Column: Flexible container for language switcher */}
      <View style={[styles.sideCol, styles.rightCol]}>
        {rightElement || <View style={styles.placeholder} />}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 8,
    backgroundColor: 'transparent',
    zIndex: 50,
  },
  sideCol: {
    minWidth: 44,
    justifyContent: 'center',
  },
  leftCol: {
    alignItems: 'flex-start',
  },
  rightCol: {
    alignItems: 'flex-end',
  },
  centerCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  openBackButton: {
    paddingVertical: 6,
    paddingRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2.5,
    marginLeft: 3.5,
  },
  placeholder: {
    width: 32,
    height: 32,
  },
});

export default AuthHeader;
