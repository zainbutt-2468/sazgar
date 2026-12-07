import React, { createContext, useContext, useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  Platform,
  StatusBar,
  Animated,
  Easing,
  PanResponder,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from './Text';
import { borderRadius, spacing } from '../../theme/spacing';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastOptions {
  type?: ToastType;
  title: string;
  message?: string;
  duration?: number;
}

interface ToastContextType {
  showToast: (options: ToastOptions) => void;
  hideToast: () => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const insets = useSafeAreaInsets();
  const [toast, setToast] = useState<ToastOptions | null>(null);

  // Animated values for translation and opacity
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(-100)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismissImmediate = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast(null);
    translateX.setValue(0);
    translateY.setValue(-100);
    opacity.setValue(0);
  };

  const hideToast = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: -90,
        duration: 220,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start(() => {
      dismissImmediate();
    });
  };

  const showToast = (options: ToastOptions) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast(options);

    translateX.setValue(0);
    translateY.setValue(-90);
    opacity.setValue(0);

    // Smooth entrance
    Animated.parallel([
      Animated.spring(translateY, {
        toValue: 0,
        tension: 70,
        friction: 9,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();

    const duration = options.duration || 4000;
    timerRef.current = setTimeout(() => {
      hideToast();
    }, duration);
  };

  // PanResponder to enable smooth swipe-to-dismiss (both upwards and sideways)
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dx) > 6 || Math.abs(gestureState.dy) > 6;
      },
      onPanResponderGrant: () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      },
      onPanResponderMove: (_, gestureState) => {
        // Horizontal tracking
        translateX.setValue(gestureState.dx);

        // Vertical tracking: free upward dragging, rubberband downward
        if (gestureState.dy < 0) {
          translateY.setValue(gestureState.dy);
        } else {
          translateY.setValue(gestureState.dy * 0.25);
        }

        // Smooth fade out as user drags away
        const distance = Math.sqrt(
          gestureState.dx * gestureState.dx + gestureState.dy * gestureState.dy
        );
        const newOpacity = Math.max(0.15, 1 - distance / 200);
        opacity.setValue(newOpacity);
      },
      onPanResponderRelease: (_, gestureState) => {
        const { dx, dy, vx, vy } = gestureState;

        // 1. Swipe UP check
        if (dy < -28 || vy < -0.45) {
          Animated.parallel([
            Animated.timing(translateY, {
              toValue: -120,
              duration: 180,
              easing: Easing.in(Easing.cubic),
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: 0,
              duration: 160,
              useNativeDriver: true,
            }),
          ]).start(() => {
            dismissImmediate();
          });
          return;
        }

        // 2. Swipe RIGHT check
        if (dx > 45 || vx > 0.45) {
          Animated.parallel([
            Animated.timing(translateX, {
              toValue: 420,
              duration: 180,
              easing: Easing.out(Easing.cubic),
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: 0,
              duration: 160,
              useNativeDriver: true,
            }),
          ]).start(() => {
            dismissImmediate();
          });
          return;
        }

        // 3. Swipe LEFT check
        if (dx < -45 || vx < -0.45) {
          Animated.parallel([
            Animated.timing(translateX, {
              toValue: -420,
              duration: 180,
              easing: Easing.out(Easing.cubic),
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: 0,
              duration: 160,
              useNativeDriver: true,
            }),
          ]).start(() => {
            dismissImmediate();
          });
          return;
        }

        // 4. If not swiped enough, spring smoothly back to center
        Animated.parallel([
          Animated.spring(translateX, {
            toValue: 0,
            tension: 75,
            friction: 9,
            useNativeDriver: true,
          }),
          Animated.spring(translateY, {
            toValue: 0,
            tension: 75,
            friction: 9,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 1,
            duration: 140,
            useNativeDriver: true,
          }),
        ]).start(() => {
          timerRef.current = setTimeout(() => {
            hideToast();
          }, 2400);
        });
      },
    })
  ).current;

  // Solid full color configuration for each toast type
  const getToastColors = (type: ToastType = 'info') => {
    switch (type) {
      case 'success':
        return {
          icon: 'checkmark-circle' as const,
          bgColor: '#64ff43',
          shadowColor: '#64ff43',
          textColor: '#111827',
          subtextColor: 'rgba(17, 24, 39, 0.88)',
          iconColor: '#111827',
          iconWrapBg: 'rgba(17, 24, 39, 0.12)',
        };
      case 'error':
        return {
          icon: 'alert-circle' as const,
          bgColor: '#E11D2E', // Solid Sazgar Brand Red
          shadowColor: '#E11D2E',
          textColor: '#FFFFFF',
          subtextColor: 'rgba(255, 255, 255, 0.94)',
          iconColor: '#FFFFFF',
          iconWrapBg: 'rgba(255, 255, 255, 0.22)',
        };
      case 'warning':
        return {
          icon: 'warning' as const,
          bgColor: '#D97706', // Solid Amber
          shadowColor: '#D97706',
          textColor: '#FFFFFF',
          subtextColor: 'rgba(255, 255, 255, 0.94)',
          iconColor: '#FFFFFF',
          iconWrapBg: 'rgba(255, 255, 255, 0.22)',
        };
      case 'info':
      default:
        return {
          icon: 'information-circle' as const,
          bgColor: '#2563EB', // Solid Blue
          shadowColor: '#2563EB',
          textColor: '#FFFFFF',
          subtextColor: 'rgba(255, 255, 255, 0.94)',
          iconColor: '#FFFFFF',
          iconWrapBg: 'rgba(255, 255, 255, 0.22)',
        };
    }
  };

  const currentTheme = toast ? getToastColors(toast.type) : null;
  const topOffset = Math.max(
    insets.top,
    Platform.OS === 'android' ? (StatusBar.currentHeight || 24) : 20
  ) + 4;

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      {children}
      {toast && currentTheme && (
        <View style={[styles.toastContainer, { top: topOffset }]} pointerEvents="box-none">
          <Animated.View
            {...panResponder.panHandlers}
            style={[
              styles.toastCard,
              {
                backgroundColor: currentTheme.bgColor,
                shadowColor: currentTheme.shadowColor,
                opacity,
                transform: [{ translateX }, { translateY }],
              },
            ]}
          >
            <View style={styles.contentRow}>
              {/* Icon with translucent circle backdrop */}
              <View style={[styles.iconWrap, { backgroundColor: currentTheme.iconWrapBg }]}>
                <Ionicons
                  name={currentTheme.icon}
                  size={24}
                  color={currentTheme.iconColor}
                />
              </View>

              {/* Title & Message */}
              <View style={styles.textWrap}>
                <AppText variant="label" weight="bold" color={currentTheme.textColor}>
                  {toast.title}
                </AppText>
                {toast.message && (
                  <AppText
                    variant="bodySmall"
                    color={currentTheme.subtextColor}
                    style={{ marginTop: 2, lineHeight: 18 }}
                  >
                    {toast.message}
                  </AppText>
                )}
              </View>
            </View>
          </Animated.View>
        </View>
      )}
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

const styles = StyleSheet.create({
  toastContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 999999,
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  toastCard: {
    width: '100%',
    maxWidth: 420,
    borderRadius: borderRadius.lg,
    paddingVertical: 14,
    paddingHorizontal: 16,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  textWrap: {
    flex: 1,
  },
});

export default ToastProvider;
