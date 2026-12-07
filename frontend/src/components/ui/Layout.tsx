import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Platform,
  StatusBar,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { borderRadius, layout, shadows, spacing } from '../../theme/spacing';
import { AppText } from './Text';

export const ScreenContainer: React.FC<{
  children: React.ReactNode;
  style?: ViewStyle;
}> = ({ children, style }) => {
  const { colors } = useTheme();

  return (
    <SafeAreaView style={[styles.screenSafeArea, { backgroundColor: colors.background }]}>
      <View style={[styles.screenWrapper, { backgroundColor: colors.background }]}>
        <View style={[styles.screenContent, style]}>{children}</View>
      </View>
    </SafeAreaView>
  );
};

export const AppHeader: React.FC<{
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  style?: ViewStyle;
}> = ({ title, subtitle, showBack = false, onBack, rightAction, style }) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.headerBar,
        {
          backgroundColor: colors.surfaceElevated,
          borderBottomColor: colors.borderSubtle,
        },
        shadows.sm,
        style,
      ]}
    >
      <View style={styles.headerLeft}>
        {showBack && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onBack}
            style={[styles.backBtn, { backgroundColor: colors.surface }]}
          >
            <Ionicons name="arrow-back" size={20} color={colors.textMain} />
          </TouchableOpacity>
        )}
        <View style={styles.headerTitleGroup}>
          <AppText variant="h3" weight="bold" color={colors.textMain}>
            {title}
          </AppText>
          {subtitle && (
            <AppText variant="caption" color={colors.textMuted}>
              {subtitle}
            </AppText>
          )}
        </View>
      </View>
      {rightAction && <View style={styles.headerRight}>{rightAction}</View>}
    </View>
  );
};

export const TabSwitcher: React.FC<{
  tabs: string[];
  activeIndex: number;
  onTabChange: (index: number) => void;
  style?: ViewStyle;
}> = ({ tabs, activeIndex, onTabChange, style }) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.tabSwitcherContainer,
        { backgroundColor: colors.surface, borderColor: colors.border },
        style,
      ]}
    >
      {tabs.map((tab, idx) => {
        const isActive = activeIndex === idx;
        return (
          <TouchableOpacity
            key={idx}
            activeOpacity={0.8}
            onPress={() => onTabChange(idx)}
            style={[
              styles.tabPill,
              isActive && {
                backgroundColor: colors.primary,
                ...shadows.redGlow,
              },
            ]}
          >
            <AppText
              variant="bodySmall"
              weight={isActive ? 'bold' : 'medium'}
              color={isActive ? '#FFFFFF' : colors.textMuted}
            >
              {tab}
            </AppText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export const SectionHeader: React.FC<{
  title: string;
  actionText?: string;
  onAction?: () => void;
  style?: ViewStyle;
}> = ({ title, actionText, onAction, style }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.sectionHeaderRow, style]}>
      <AppText variant="h3" weight="bold">
        {title}
      </AppText>
      {actionText && onAction && (
        <TouchableOpacity activeOpacity={0.7} onPress={onAction}>
          <AppText variant="bodySmall" weight="bold" color={colors.primary}>
            {actionText}
          </AppText>
        </TouchableOpacity>
      )}
    </View>
  );
};

export const ListItem: React.FC<{
  title: string;
  subtitle?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  rightText?: string;
  onPress?: () => void;
  showChevron?: boolean;
  style?: ViewStyle;
}> = ({ title, subtitle, icon, rightText, onPress, showChevron = true, style }) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      disabled={!onPress}
      onPress={onPress}
      style={[
        styles.listItemRow,
        {
          backgroundColor: colors.surfaceElevated,
          borderColor: colors.borderSubtle,
        },
        style,
      ]}
    >
      {icon && (
        <View style={[styles.listIconWrap, { backgroundColor: colors.primaryLight }]}>
          <Ionicons name={icon} size={20} color={colors.primary} />
        </View>
      )}
      <View style={styles.listTextGroup}>
        <AppText variant="bodyMedium" weight="semiBold" color={colors.textMain}>
          {title}
        </AppText>
        {subtitle && (
          <AppText variant="caption" color={colors.textMuted}>
            {subtitle}
          </AppText>
        )}
      </View>
      {rightText && (
        <AppText variant="caption" color={colors.textMuted} style={{ marginRight: 6 }}>
          {rightText}
        </AppText>
      )}
      {showChevron && (
        <Ionicons name="chevron-forward" size={18} color={colors.textSubtle} />
      )}
    </TouchableOpacity>
  );
};

export const Spacer: React.FC<{ size?: number; horizontal?: boolean }> = ({
  size = 16,
  horizontal = false,
}) => {
  return (
    <View
      style={{
        width: horizontal ? size : undefined,
        height: !horizontal ? size : undefined,
      }}
    />
  );
};

export const BottomTabBar: React.FC<{
  activeTab: string;
  onSelectTab: (tabId: string) => void;
}> = ({ activeTab, onSelectTab }) => {
  const { colors } = useTheme();

  const tabs = [
    { id: 'home', label: 'Home', icon: 'home-outline', activeIcon: 'home' },
    { id: 'services', label: 'Services', icon: 'grid-outline', activeIcon: 'grid' },
    { id: 'jobs', label: 'Jobs', icon: 'briefcase-outline', activeIcon: 'briefcase' },
    { id: 'chat', label: 'Messages', icon: 'chatbubbles-outline', activeIcon: 'chatbubbles' },
    { id: 'profile', label: 'Profile', icon: 'person-outline', activeIcon: 'person' },
  ];

  return (
    <View
      style={[
        styles.bottomBarContainer,
        {
          backgroundColor: colors.surfaceElevated,
          borderTopColor: colors.borderSubtle,
        },
        shadows.md,
      ]}
    >
      {tabs.map((t) => {
        const isActive = activeTab === t.id;
        return (
          <TouchableOpacity
            key={t.id}
            activeOpacity={0.7}
            onPress={() => onSelectTab(t.id)}
            style={styles.tabBtn}
          >
            <Ionicons
              name={(isActive ? t.activeIcon : t.icon) as any}
              size={22}
              color={isActive ? colors.primary : colors.textMuted}
            />
            <AppText
              variant="caption"
              weight={isActive ? 'bold' : 'regular'}
              color={isActive ? colors.primary : colors.textMuted}
              style={{ marginTop: 2, fontSize: 10.5 }}
            >
              {t.label}
            </AppText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  screenSafeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  screenWrapper: {
    flex: 1,
    alignItems: 'center',
  },
  screenContent: {
    flex: 1,
    width: '100%',
    maxWidth: layout.maxContentWidth,
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleGroup: {
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tabSwitcherContainer: {
    flexDirection: 'row',
    borderRadius: borderRadius.md,
    padding: 4,
    borderWidth: 1,
    marginVertical: spacing.sm,
  },
  tabPill: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.sm,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: spacing.md,
  },
  listItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    marginVertical: 4,
  },
  listIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  listTextGroup: {
    flex: 1,
  },
  bottomBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 8,
    paddingBottom: Platform.OS === 'ios' ? 24 : 10,
    borderTopWidth: 1,
  },
  tabBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
});
