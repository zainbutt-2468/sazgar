import React, { useEffect, useRef, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Platform,
  Animated,
  Easing,
  Modal,
  ViewStyle,
  StyleProp,
} from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useTheme } from '../../theme/ThemeContext';
import { spacing } from '../../theme/spacing';

export interface LoaderProps {
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

export const Loader: React.FC<LoaderProps> = ({
  size = 50,
  color,
  style,
}) => {
  const { colors } = useTheme();
  const activeColor = color || colors.primary;

  const spinAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: Platform.OS !== 'web',
      })
    );
    animation.start();
    return () => animation.stop();
  }, [spinAnim]);

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const borderWidth = Math.max(3, Math.round(size * 0.16));
  const r = (size - borderWidth) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const dotRadius = borderWidth / 2;

  // Precompute smooth conic gradient arc segments for Mobile (Native SVG)
  const segments = useMemo(() => {
    const numSegments = 36;
    const arcSpan = 252; // 70% of circle, exactly matching conic-gradient(#0000 30%, activeColor)
    const dPhi = arcSpan / numSegments;
    const items = [];

    for (let i = 0; i < numSegments; i++) {
      const phiStart = i * dPhi;
      // 1.08 overlap to avoid subpixel antialiasing gaps between segments
      const phiEnd = (i + 1.08) * dPhi;

      // Trailing counter-clockwise from 12 o'clock (-90 degrees)
      const theta1 = (-90 - phiStart) * (Math.PI / 180);
      const theta2 = (-90 - phiEnd) * (Math.PI / 180);

      const x1 = cx + r * Math.cos(theta1);
      const y1 = cy + r * Math.sin(theta1);
      const x2 = cx + r * Math.cos(theta2);
      const y2 = cy + r * Math.sin(theta2);

      // Smooth opacity fade along the tail
      const opacity = Math.max(0.01, Math.pow(1 - i / numSegments, 1.25));

      items.push({
        d: `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 0 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
        opacity,
        isTip: i === numSegments - 1,
      });
    }
    return items;
  }, [cx, cy, r, borderWidth, size]);

  if (Platform.OS === 'web') {
    const dotSize = Math.max(4, Math.round(size * 0.16));

    return (
      <View style={[{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }, style]}>
        {/* On React Native Web, render standard web div with exact CSS requested */}
        {React.createElement('div', {
          style: {
            width: `${size}px`,
            height: `${size}px`,
            borderRadius: '50%',
            background: `radial-gradient(farthest-side, ${activeColor} 94%, #0000) top/${dotSize}px ${dotSize}px no-repeat, conic-gradient(#0000 30%, ${activeColor})`,
            WebkitMask: `radial-gradient(farthest-side, #0000 calc(100% - ${borderWidth}px), #000 0)`,
            mask: `radial-gradient(farthest-side, #0000 calc(100% - ${borderWidth}px), #000 0)`,
            animation: 'sazgarSpin 1s infinite linear',
          },
        })}
        {/* Inject CSS animation rule into DOM if not present */}
        {React.createElement('style', {
          dangerouslySetInnerHTML: {
            __html: `
              @keyframes sazgarSpin {
                100% { transform: rotate(1turn); }
              }
            `,
          },
        })}
      </View>
    );
  }

  // React Native Mobile (iOS & Android) - Vector conic gradient + leading head ball
  return (
    <Animated.View
      style={[
        {
          width: size,
          height: size,
          alignItems: 'center',
          justifyContent: 'center',
          transform: [{ rotate: spin }],
        },
        style,
      ]}
    >
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {segments.map((seg, idx) => (
          <Path
            key={idx}
            d={seg.d}
            stroke={activeColor}
            strokeWidth={borderWidth}
            strokeOpacity={seg.opacity}
            strokeLinecap={seg.isTip ? 'round' : 'butt'}
            fill="none"
          />
        ))}
        {/* Leading round ball at 12 o'clock */}
        <Circle cx={cx} cy={cy - r} r={dotRadius} fill={activeColor} />
      </Svg>
    </Animated.View>
  );
};

export interface FullScreenLoaderProps {
  visible: boolean;
  message?: string;
}

export const FullScreenLoader: React.FC<FullScreenLoaderProps> = ({
  visible,
  message = 'Loading...',
}) => {
  const { colors } = useTheme();

  return (
    <Modal transparent animationType="fade" visible={visible}>
      <View style={[styles.fullScreenBackdrop, { backgroundColor: colors.overlay }]}>
        <View style={[styles.fullScreenCard, { backgroundColor: colors.surfaceElevated, borderColor: colors.border }]}>
          <Loader size={54} />
          {message && (
            <Text
              style={{
                marginTop: spacing.md,
                color: colors.textMain,
                fontSize: 15,
                fontWeight: '500',
              }}
            >
              {message}
            </Text>
          )}
        </View>
      </View>
    </Modal>
  );
};

export const SkeletonLoader: React.FC<{
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}> = ({ width = '100%', height = 20, borderRadius = 8, style }) => {
  const { colors } = useTheme();
  return (
    <View
      style={[
        {
          width: width as any,
          height,
          borderRadius,
          backgroundColor: colors.surfaceHover,
        },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  nativeLoader: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  nativeDot: {
    position: 'absolute',
  },
  fullScreenBackdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  fullScreenCard: {
    padding: spacing.xl,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    minWidth: 160,
  },
});
