import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { spacing } from '../../theme/spacing';
import { AppText } from './Text';
import { Button } from './Button';

export interface StateViewProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  buttonTitle?: string;
  onButtonPress?: () => void;
  style?: ViewStyle;
}

export const EmptyState: React.FC<StateViewProps> = ({
  icon = 'file-tray-outline',
  title = 'No Jobs or Bookings Yet',
  description = 'You have not placed any service orders or applications yet.',
  buttonTitle,
  onButtonPress,
  style,
}) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, style]}>
      <View style={[styles.iconCircle, { backgroundColor: colors.surfaceHover }]}>
        <Ionicons name={icon} size={42} color={colors.primary} />
      </View>
      <AppText variant="h3" weight="bold" align="center" style={{ marginBottom: 6 }}>
        {title}
      </AppText>
      <AppText variant="bodyMedium" color={colors.textMuted} align="center" style={styles.desc}>
        {description}
      </AppText>
      {buttonTitle && onButtonPress && (
        <Button
          title={buttonTitle}
          onPress={onButtonPress}
          variant="primary"
          size="md"
          style={{ marginTop: spacing.lg }}
        />
      )}
    </View>
  );
};

export const NoInternetState: React.FC<{ onRetry?: () => void; style?: ViewStyle }> = ({
  onRetry,
  style,
}) => {
  return (
    <EmptyState
      icon="cloud-offline-outline"
      title="No Internet Connection"
      description="Please verify your mobile data or Wi-Fi network and try connecting again."
      buttonTitle={onRetry ? 'Retry Connection' : undefined}
      onButtonPress={onRetry}
      style={style}
    />
  );
};

export const NoResultsState: React.FC<{ onReset?: () => void; query?: string; style?: ViewStyle }> = ({
  onReset,
  query,
  style,
}) => {
  return (
    <EmptyState
      icon="search-outline"
      title="No Matching Workers Found"
      description={
        query
          ? `We couldn't find any results for "${query}". Try adjusting your keywords or location.`
          : 'No services match the active filters. Try expanding your search radius.'
      }
      buttonTitle={onReset ? 'Clear Filters' : undefined}
      onButtonPress={onReset}
      style={style}
    />
  );
};

export const ErrorState: React.FC<{ onRetry?: () => void; message?: string; style?: ViewStyle }> = ({
  onRetry,
  message = 'An unexpected error occurred while communicating with the server.',
  style,
}) => {
  return (
    <EmptyState
      icon="alert-circle-outline"
      title="Something Went Wrong"
      description={message}
      buttonTitle={onRetry ? 'Try Again' : undefined}
      onButtonPress={onRetry}
      style={style}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    width: '100%',
  },
  iconCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  desc: {
    maxWidth: 320,
    lineHeight: 21,
  },
});
