import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  Image,
  Animated,
  Easing,
  useWindowDimensions,
  StatusBar,
  TouchableWithoutFeedback,
} from 'react-native';
import { useScreenNavBar, setScreenNavBar } from '../../utils/navigationBarController';

export interface CustomerWelcomeScreenProps {
  onContinueToDashboard?: () => void;
}

export const CustomerWelcomeScreen: React.FC<CustomerWelcomeScreenProps> = ({
  onContinueToDashboard,
}) => {
  const { width } = useWindowDimensions();

  // State to instantly switch status bar & safe area at exactly 98% zoom
  const [isPassed98, setIsPassed98] = useState<boolean>(false);

  // Initial navigation bar: solid red during welcome
  useScreenNavBar('#DC2626', 'light');

  // Bigger responsive logo sizing
  const logoWidth = Math.min(width * 0.70, 270);
  const logoHeight = logoWidth / 2.76;

  // Animation drivers
  const entranceAnim = useRef(new Animated.Value(0)).current; // 0 -> 1
  const zoomProgress = useRef(new Animated.Value(0)).current; // 0 -> 1 (0% to 100% zoom)

  const onContinueRef = useRef(onContinueToDashboard);
  useEffect(() => {
    onContinueRef.current = onContinueToDashboard;
  });

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const runAnimation = () => {
    // Reset values
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setIsPassed98(false);
    setScreenNavBar('#DC2626', 'light');

    entranceAnim.setValue(0);
    zoomProgress.setValue(0);

    const ENTRANCE_TIME = 420;
    const HOLD_TIME = 520;
    const ZOOM_TIME = 780;
    // Exactly at 98% zoom:
    const EXACT_98_MS = ENTRANCE_TIME + HOLD_TIME + Math.round(ZOOM_TIME * 0.975);

    // Schedule safe area / status bar / nav bar switch at EXACTLY 98% zoom
    timerRef.current = setTimeout(() => {
      setIsPassed98(true);
      setScreenNavBar('#FFFFFF', 'dark');
    }, EXACT_98_MS);

    Animated.sequence([
      // 1. Entrance: White box appears and settles in center (420ms)
      Animated.timing(entranceAnim, {
        toValue: 1,
        duration: ENTRANCE_TIME,
        easing: Easing.out(Easing.back(1.08)),
        useNativeDriver: true,
      }),

      // 2. Focused pause (520ms)
      Animated.delay(HOLD_TIME),

      // 3. Zoom Animation (780ms)
      Animated.timing(zoomProgress, {
        toValue: 1,
        duration: ZOOM_TIME,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        useNativeDriver: true,
      }),
    ]).start(() => {
      setIsPassed98(true);
      setScreenNavBar('#FFFFFF', 'dark');
      // Finalize dashboard transition
      if (onContinueRef.current) {
        onContinueRef.current();
      }
    });
  };

  useEffect(() => {
    runAnimation();
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      setScreenNavBar('#FFFFFF', 'dark');
    };
  }, []);

  // ----------------------------------------------------
  // Precise Interpolations:
  // 1. Red screen remains solid red, then at exactly 98%
  //    vanishes completely to reveal the dashboard!
  // 2. White box with logo fades out SLOWLY as it zooms
  //    forward, creating a smooth optical dissolve!
  // ----------------------------------------------------
  const redScreenOpacity = zoomProgress.interpolate({
    inputRange: [0, 0.95, 0.98, 1],
    outputRange: [1, 1, 0, 0],
    extrapolate: 'clamp',
  });

  // Scale of white box: starts at 0.85 -> 1.0 (entrance), then 1.0 -> 5.8 (zoom)
  const initialScale = entranceAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.85, 1.0],
  });

  const zoomScale = zoomProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [1.0, 5.8],
  });

  // Box & logo opacity: decreases SLOWLY throughout the zoom
  const boxOpacity = Animated.multiply(
    entranceAnim,
    zoomProgress.interpolate({
      inputRange: [0, 0.25, 0.5, 0.75, 0.98, 1],
      outputRange: [1, 0.92, 0.68, 0.32, 0, 0],
      extrapolate: 'clamp',
    })
  );

  return (
    <Animated.View
      pointerEvents={isPassed98 ? 'none' : 'box-none'}
      style={[
        styles.container,
        {
          opacity: redScreenOpacity,
        },
      ]}
    >
      {/* Status Bar: Instantly flips to dark-content with zero delay at exactly 98% */}
      <StatusBar
        barStyle={isPassed98 ? 'dark-content' : 'light-content'}
      />

      <TouchableWithoutFeedback onPress={runAnimation}>
        <View style={styles.centerContainer}>
          <Animated.View
            style={[
              styles.whiteBox,
              {
                opacity: boxOpacity,
                transform: [
                  { scale: Animated.multiply(initialScale, zoomScale) },
                ],
              },
            ]}
          >
            <Image
              source={require('../../../assets/logo/logo.png')}
              style={{ width: logoWidth, height: logoHeight }}
              resizeMode="contain"
            />
          </Animated.View>
        </View>
      </TouchableWithoutFeedback>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#DC2626', // Pure solid red
    zIndex: 9999,
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  whiteBox: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 36,
    paddingVertical: 26,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.28,
    shadowRadius: 18,
    elevation: 12,
  },
});

export default CustomerWelcomeScreen;
