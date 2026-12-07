import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  useWindowDimensions,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { AppText } from '../../components/ui/Text';
import { Button } from '../../components/ui/Button';
import { AuthHeader } from '../../components/ui/AuthHeader';
import { useScreenNavBar } from '../../utils/navigationBarController';
import { fontFamilies } from '../../theme/typography';

export type UserRole = 'customer' | 'worker';

export interface RoleSelectionScreenProps {
  onBack?: () => void;
  onSelectRole: (role: UserRole) => void;
}

export const RoleSelectionScreen: React.FC<RoleSelectionScreenProps> = ({
  onBack,
  onSelectRole,
}) => {
  const { colors } = useTheme();
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  // Keep Android system navigation bar pure white with dark buttons
  useScreenNavBar('#FFFFFF', 'dark');

  // Exact native layout measurements to ensure responsive rendering
  const [containerHeight, setContainerHeight] = useState<number>(0);
  const [containerWidth, setContainerWidth] = useState<number>(0);

  const onLayout = (e: any) => {
    const { width: w, height: h } = e.nativeEvent.layout;
    if (h > 0 && h !== containerHeight) setContainerHeight(h);
    if (w > 0 && w !== containerWidth) setContainerWidth(w);
  };

  const activeHeight = containerHeight > 0 ? containerHeight : height;
  const activeWidth = containerWidth > 0 ? containerWidth : width;

  // Responsive Breakpoints matching CompleteProfileScreen
  const isSmall = activeHeight < 720;
  const isTablet = activeWidth > 550;
  const horizontalPadding = isTablet ? 32 : 22;

  // Heading sizes matching all screens exactly
  const titleFontSize = isSmall ? 25 : isTablet ? 31 : 28;
  const titleLineHeight = isSmall ? 32 : isTablet ? 38 : 35;

  // Avatar sizing
  const avatarSize = isSmall ? 76 : isTablet ? 94 : 84;

  const handleRolePress = (role: UserRole) => {
    setSelectedRole(role);
    // Instant smooth transition to next screen as requested
    setTimeout(() => {
      onSelectRole(role);
    }, 180);
  };

  return (
    <View
      onLayout={onLayout}
      style={styles.container}
    >
      <StatusBar
        barStyle="dark-content"
      />

      {/* Top Header: Outside ScrollView so back arrow stays aligned to screen edge */}
      <AuthHeader onBack={onBack} showBack={Boolean(onBack)} />

      <View style={styles.innerContainer}>
        {/* Scrollable Container */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingHorizontal: horizontalPadding,
              paddingBottom: insets.bottom > 0 ? insets.bottom + 20 : 28,
            },
          ]}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Heading Section: Same original layout */}
          <View style={styles.headingSection}>
            <AppText
              variant="h2"
              weight="bold"
              color="#111827"
              style={[
                styles.titleText,
                { fontSize: titleFontSize, lineHeight: titleLineHeight },
              ]}
            >
              Choose Your
            </AppText>
            <AppText
              variant="h2"
              weight="bold"
              color={colors.primary}
              style={[
                styles.titleText,
                { fontSize: titleFontSize, lineHeight: titleLineHeight },
              ]}
            >
              Account Role
            </AppText>
            <AppText
              variant="bodyMedium"
              color="#6B7280"
              style={styles.subtitleText}
            >
              Select how you want to use Sazgar. Tap your role to continue.
            </AppText>
          </View>

          {/* Roles Cards Container */}
          <View style={[styles.cardsContainer, { marginTop: isSmall ? 20 : 26 }]}>
            {/* Card 1: Customer Role */}
            <TouchableOpacity
              activeOpacity={0.86}
              onPress={() => handleRolePress('customer')}
              style={[
                styles.roleCard,
                selectedRole === 'customer' && styles.roleCardActive,
              ]}
            >
              {/* Top Badge */}
              <View style={styles.badgeRow}>
                <View style={[styles.pillBadge, { backgroundColor: '#1F2937' }]}>
                  <AppText
                    variant="caption"
                    weight="bold"
                    color="#FFFFFF"
                    style={styles.pillText}
                  >
                    HIRE TALENT
                  </AppText>
                </View>
                <View
                  style={[
                    styles.arrowCircle,
                    selectedRole === 'customer'
                      ? { backgroundColor: colors.primary }
                      : styles.arrowCircleDefault,
                  ]}
                >
                  <Ionicons
                    name="arrow-forward"
                    size={15}
                    color={selectedRole === 'customer' ? '#FFFFFF' : '#6B7280'}
                  />
                </View>
              </View>

              {/* Content Row: 3D Avatar + Text Details */}
              <View style={styles.cardMainRow}>
                <View style={styles.avatarWrap}>
                  <Image
                    source={require('../../../assets/icons/customer.png')}
                    style={{ width: avatarSize, height: avatarSize }}
                    resizeMode="contain"
                  />
                </View>

                <View style={styles.cardTextCol}>
                  <AppText
                    variant="h3"
                    weight="bold"
                    color="#111827"
                    style={styles.roleTitle}
                  >
                    Customer
                  </AppText>
                  <AppText
                    variant="bodySmall"
                    weight="regular"
                    color="#6B7280"
                    style={styles.roleDesc}
                  >
                    Hire verified workers, mechanics, technicians & home services.
                  </AppText>
                </View>
              </View>
            </TouchableOpacity>

            {/* Card 2: Worker / Service Provider Role */}
            <TouchableOpacity
              activeOpacity={0.86}
              onPress={() => handleRolePress('worker')}
              style={[
                styles.roleCard,
                selectedRole === 'worker' && styles.roleCardActive,
              ]}
            >
              {/* Top Badge */}
              <View style={styles.badgeRow}>
                <View style={[styles.pillBadge, { backgroundColor: '#DC2626' }]}>
                  <AppText
                    variant="caption"
                    weight="bold"
                    color="#FFFFFF"
                    style={styles.pillText}
                  >
                    EARN MONEY
                  </AppText>
                </View>
                <View
                  style={[
                    styles.arrowCircle,
                    selectedRole === 'worker'
                      ? { backgroundColor: colors.primary }
                      : styles.arrowCircleDefault,
                  ]}
                >
                  <Ionicons
                    name="arrow-forward"
                    size={15}
                    color={selectedRole === 'worker' ? '#FFFFFF' : '#6B7280'}
                  />
                </View>
              </View>

              {/* Content Row: 3D Avatar + Text Details */}
              <View style={styles.cardMainRow}>
                <View style={styles.avatarWrap}>
                  <Image
                    source={require('../../../assets/icons/worker.png')}
                    style={{ width: avatarSize, height: avatarSize }}
                    resizeMode="contain"
                  />
                </View>

                <View style={styles.cardTextCol}>
                  <AppText
                    variant="h3"
                    weight="bold"
                    color="#111827"
                    style={styles.roleTitle}
                  >
                    Service Provider
                  </AppText>
                  <AppText
                    variant="bodySmall"
                    weight="regular"
                    color="#6B7280"
                    style={styles.roleDesc}
                  >
                    Offer your skills, receive real jobs & grow your daily earnings.
                  </AppText>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Fixed Footer with Button matching all other screens */}
        <View
          style={[
            styles.bottomContainer,
            {
              paddingHorizontal: horizontalPadding,
              paddingBottom: insets.bottom > 0 ? insets.bottom + 8 : 16,
              backgroundColor: '#FFFFFF',
            },
          ]}
        >
          <Button
            title="Continue"
            variant="primary"
            size="md"
            disabled={!selectedRole}
            onPress={() => {
              if (selectedRole) onSelectRole(selectedRole);
            }}
            fullWidth
            style={styles.continueBtn}
            textStyle={styles.continueBtnText}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 12,
    flexGrow: 1,
  },
  headingSection: {
    marginTop: 18,
    marginBottom: 4,
  },
  titleText: {
    letterSpacing: -0.5,
  },
  subtitleText: {
    marginTop: 8,
    lineHeight: 22,
  },
  cardsContainer: {
    width: '100%',
    gap: 14,
  },
  roleCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    padding: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  roleCardActive: {
    borderColor: '#DC2626',
    backgroundColor: '#FFFBFB',
    shadowColor: '#DC2626',
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  pillBadge: {
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 5,
  },
  pillText: {
    fontSize: 10,
    letterSpacing: 0.5,
    includeFontPadding: false,
  },
  arrowCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowCircleDefault: {
    backgroundColor: '#F3F4F6',
  },
  cardMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cardTextCol: {
    flex: 1,
  },
  roleTitle: {
    fontSize: 17.5,
    lineHeight: 22,
    marginBottom: 2,
  },
  roleDesc: {
    fontSize: 13,
    lineHeight: 18,
  },
  bottomContainer: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  continueBtn: {
    height: 50,
    borderRadius: 8,
  },
  continueBtnText: {
    fontSize: 15.5,
    letterSpacing: 0.2,
  },
});

export default RoleSelectionScreen;
