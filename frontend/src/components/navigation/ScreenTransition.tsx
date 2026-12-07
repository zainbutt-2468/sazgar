import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Easing, useWindowDimensions } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';

export type TransitionDirection = 'forward' | 'backward' | 'none';

export interface ScreenTransitionProps {
  screenKey: string;
  direction?: TransitionDirection;
  children: React.ReactNode;
}

/**
 * ScreenTransition: Provides smooth 60fps native-driven slide & subtle fade
 * animations when navigating between screens.
 */
export const ScreenTransition: React.FC<ScreenTransitionProps> = ({
  screenKey,
  direction = 'forward',
  children,
}) => {
  const { width } = useWindowDimensions();
  const { isDark } = useTheme();
  const animValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    animValue.setValue(0);
    Animated.timing(animValue, {
      toValue: 1,
      duration: 250,
      easing: Easing.out(Easing.poly(4)),
      useNativeDriver: true,
    }).start();
  }, [screenKey]);

  const themeBg = isDark ? '#121212' : '#FFFFFF';

  if (direction === 'none') {
    return (
      <Animated.View style={[styles.container, { backgroundColor: themeBg }]}>
        {children}
      </Animated.View>
    );
  }

  // Forward transition enters from right (+35% width); backward enters from left (-35% width)
  const initialOffset = direction === 'forward' ? width * 0.25 : -width * 0.25;

  const translateX = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [initialOffset, 0],
  });

  const opacity = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.85, 1],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: themeBg,
          opacity,
          transform: [{ translateX }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
});

export default ScreenTransition;
