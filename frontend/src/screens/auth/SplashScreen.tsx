import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Image,
  Animated,
  Easing,
  useWindowDimensions,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import Svg, {
  Path,
  Defs,
  LinearGradient,
  Stop,
  Circle,
  G,
} from 'react-native-svg';
import { useSystemNavBar } from '../../utils/navigationBar';

export interface SplashScreenProps {
  onFinish?: () => void;
  duration?: number;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  onFinish,
  duration = 2400,
}) => {
  const { width, height } = useWindowDimensions();

  // Keep navigation bar red on splash
  useSystemNavBar('#E11D2E', 'light');

  // Animations
  const logoFade = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.92)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const screenFade = useRef(new Animated.Value(1)).current;

  // Responsive calculations
  const isTablet = width > 550;
  const logoWidth = Math.min(width * 0.74, isTablet ? 380 : 300);
  const logoHeight = logoWidth / 2.76;

  useEffect(() => {
    // 1. Logo entrance animation (spring & fade in)
    Animated.parallel([
      Animated.timing(logoFade, {
        toValue: 1,
        duration: 750,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(logoScale, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.back(1.08)),
        useNativeDriver: true,
      }),
    ]).start();

    // 2. Capsule Progress Bar animation (0% -> 100%)
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: duration - 300,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      useNativeDriver: false,
    }).start();

    // 3. Smooth exit transition
    if (onFinish && duration > 0) {
      const timer = setTimeout(() => {
        Animated.timing(screenFade, {
          toValue: 0,
          duration: 350,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }).start(() => {
          onFinish();
        });
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration, logoFade, logoScale, onFinish, progressAnim, screenFade]);

  const handleSkip = () => {
    if (onFinish) {
      Animated.timing(screenFade, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => {
        onFinish();
      });
    }
  };

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <Animated.View
      style={[
        StyleSheet.absoluteFill,
        styles.container,
        { opacity: screenFade },
      ]}
    >
      <StatusBar barStyle="dark-content" />

      <TouchableOpacity
        activeOpacity={1}
        onPress={handleSkip}
        style={StyleSheet.absoluteFill}
      >
        {/* Soft Pristine White Top Backdrop */}
        <View style={styles.topBackdrop} />

        {/* Multi-layered Organic Wave Dividing Top and Bottom */}
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={StyleSheet.absoluteFill}
        >
          <Defs>
            {/* Rich multi-stop brand red gradient */}
            <LinearGradient id="sazgarRedGrad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#E11D2E" stopOpacity="1" />
              <Stop offset="45%" stopColor="#C81E28" stopOpacity="1" />
              <Stop offset="100%" stopColor="#991B1B" stopOpacity="1" />
            </LinearGradient>

            {/* Subtle glow highlight on the wave crest */}
            <LinearGradient id="waveCrestGlow" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.3" />
              <Stop offset="50%" stopColor="#FFE4E6" stopOpacity="0.1" />
              <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.25" />
            </LinearGradient>
          </Defs>

          {/* Layer 1: Deep Wine-Red Ambient Back Wave */}
          <Path
            d="M 0,43.5 C 18,48 30,52.5 48,52.5 C 68,52.5 82,49 100,47.5 L 100,100 L 0,100 Z"
            fill="#881337"
            opacity={0.35}
          />

          {/* Layer 2: Middle Accent Wave with soft shadow depth */}
          <Path
            d="M 0,45.5 C 16,50.5 28,55.5 46,55.5 C 66,55.5 83,51.5 100,50 L 100,100 L 0,100 Z"
            fill="#B91C1C"
            opacity={0.65}
          />

          {/* Layer 3: Foreground Primary Sazgar Wave */}
          <Path
            d="M 0,47.5 C 14,53 26,58.2 44,58.2 C 64,58.2 82,54.5 100,53 L 100,100 L 0,100 Z"
            fill="url(#sazgarRedGrad)"
          />

          {/* Layer 4: Delicate highlighted wave crest line */}
          <Path
            d="M 0,47.5 C 14,53 26,58.2 44,58.2 C 64,58.2 82,54.5 100,53"
            stroke="url(#waveCrestGlow)"
            strokeWidth={0.8}
            fill="none"
          />
        </Svg>

        {/* Logo Container in White Section (Slightly higher than before: 35% height) */}
        <View
          style={[
            styles.logoContainer,
            {
              top: height * 0.35 - logoHeight / 2,
            },
          ]}
        >
          <Animated.View
            style={[
              styles.logoWrapper,
              {
                opacity: logoFade,
                transform: [{ scale: logoScale }],
              },
            ]}
          >
            <Image
              source={require('../../../assets/logo/logo.png')}
              style={{
                width: logoWidth,
                height: logoHeight,
              }}
              resizeMode="contain"
            />
          </Animated.View>
        </View>

        {/* Bottom Section: Clean Capsule Progress Bar */}
        <View style={[styles.bottomSection, { paddingBottom: Math.max(36, height * 0.08) }]}>
          <View style={styles.progressTrack}>
            <Animated.View
              style={[
                styles.progressFill,
                { width: progressWidth },
              ]}
            />
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    zIndex: 9999,
  },
  topBackdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#FFFFFF',
  },
  logoContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  logoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#E11D2E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 3,
  },
  bottomSection: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 20,
  },
  progressTrack: {
    width: 120,
    height: 4.5,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
    shadowColor: '#FFFFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
});

export default SplashScreen;
