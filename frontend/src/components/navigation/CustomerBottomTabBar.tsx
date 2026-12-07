import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../ui/Text';

export type CustomerTabKey = 'home' | 'myjobs' | 'chat' | 'profile' | 'post';

export interface CustomerBottomTabBarProps {
  activeTab?: CustomerTabKey | number;
  onPressHome?: () => void;
  onPressMyJobs?: () => void;
  onPressPostJob?: () => void;
  onPressChat?: () => void;
  onPressProfile?: () => void;
}

export const CustomerBottomTabBar: React.FC<CustomerBottomTabBarProps> = ({
  activeTab = 'home',
  onPressHome,
  onPressMyJobs,
  onPressPostJob,
  onPressChat,
  onPressProfile,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const isHome = activeTab === 'home' || activeTab === 0;
  const isMyJobs = activeTab === 'myjobs' || activeTab === 1;
  const isChat = activeTab === 'chat' || activeTab === 2;
  const isProfile = activeTab === 'profile' || activeTab === 3;

  const activeColor = '#DC2626';
  const inactiveColor = '#9CA3AF';

  return (
    <View
      style={[
        styles.bottomTabBar,
        {
          paddingBottom: insets.bottom > 0 ? insets.bottom : 8,
          backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
          borderTopColor: isDark ? '#374151' : '#F3F4F6',
        },
      ]}
    >
      {/* Left Button 1: Home - ALWAYS outline icon, red border/outline when active, never filled */}
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPressHome}
        style={styles.tabItem}
      >
        <Ionicons
          name="home-outline"
          size={22}
          color={isHome ? activeColor : inactiveColor}
        />
        <AppText
          variant="caption"
          weight={isHome ? 'bold' : 'medium'}
          color={isHome ? activeColor : inactiveColor}
          style={{ marginTop: 3 }}
        >
          {isUrdu ? 'ہوم' : 'Home'}
        </AppText>
      </TouchableOpacity>

      {/* Left Button 2: My Jobs */}
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPressMyJobs}
        style={styles.tabItem}
      >
        <Image
          source={require('../../../assets/icons/tab-myjobs.png')}
          style={{
            width: 23,
            height: 23,
            tintColor: isMyJobs ? activeColor : inactiveColor,
          }}
          resizeMode="contain"
        />
        <AppText
          variant="caption"
          weight={isMyJobs ? 'bold' : 'medium'}
          color={isMyJobs ? activeColor : inactiveColor}
          style={{ marginTop: 3 }}
        >
          {isUrdu ? 'میری جابز' : 'My Jobs'}
        </AppText>
      </TouchableOpacity>

      {/* Center: Post Job Button */}
      <View style={styles.centerPostBtnWrap}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onPressPostJob}
          style={styles.centerPostBtn}
        >
          <Ionicons name="add" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <AppText
          variant="caption"
          weight="bold"
          color={activeColor}
          style={{ marginTop: 2, fontSize: 10.5 }}
        >
          {isUrdu ? 'پوسٹ جاب' : 'Post Job'}
        </AppText>
      </View>

      {/* Right Button 1: Chat */}
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPressChat}
        style={styles.tabItem}
      >
        <Image
          source={require('../../../assets/icons/tab-chat.png')}
          style={{
            width: 22,
            height: 22,
            tintColor: isChat ? activeColor : inactiveColor,
          }}
          resizeMode="contain"
        />
        <AppText
          variant="caption"
          weight={isChat ? 'bold' : 'medium'}
          color={isChat ? activeColor : inactiveColor}
          style={{ marginTop: 3 }}
        >
          {isUrdu ? 'چیٹ' : 'Chat'}
        </AppText>
      </TouchableOpacity>

      {/* Right Button 2: Profile */}
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPressProfile}
        style={styles.tabItem}
      >
        <Image
          source={require('../../../assets/icons/tab-profile.png')}
          style={{
            width: 22,
            height: 22,
            tintColor: isProfile ? activeColor : inactiveColor,
          }}
          resizeMode="contain"
        />
        <AppText
          variant="caption"
          weight={isProfile ? 'bold' : 'medium'}
          color={isProfile ? activeColor : inactiveColor}
          style={{ marginTop: 3 }}
        >
          {isUrdu ? 'پروفائل' : 'Profile'}
        </AppText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  bottomTabBar: {
    height: 64,
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 8,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 58,
  },
  centerPostBtnWrap: {
    top: -12,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 54,
  },
  centerPostBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
});

export default CustomerBottomTabBar;
