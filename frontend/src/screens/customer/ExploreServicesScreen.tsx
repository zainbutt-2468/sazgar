import React, { useState, useMemo } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { AppText } from '../../components/ui/Text';
import { CustomerBottomTabBar } from '../../components/navigation/CustomerBottomTabBar';
import { SERVICES, ServiceCategory } from '../../data/services';

export interface ExploreServicesScreenProps {
  onBack: () => void;
  onSelectService?: (service: ServiceCategory) => void;
  onOpenHome?: () => void;
  onOpenMyJobs?: () => void;
  onOpenPostJob?: () => void;
  onOpenChat?: () => void;
  onOpenProfile?: () => void;
}

// Map each service id to its official high-res Red PNG icon
const SERVICE_ICONS: Record<string, any> = {
  electrician: require('../../../assets/icons/service-electrician.png'),
  plumber: require('../../../assets/icons/service-plumber.png'),
  'ac-technician': require('../../../assets/icons/service-ac.png'),
  carpenter: require('../../../assets/icons/service-carpenter.png'),
  painter: require('../../../assets/icons/service-painter.png'),
  'appliance-repair': require('../../../assets/icons/service-appliance.png'),
  'home-cleaning': require('../../../assets/icons/service-cleaning.png'),
  mason: require('../../../assets/icons/service-mason.png'),
  mechanic: require('../../../assets/icons/service-mechanic.png'),
};

export const ExploreServicesScreen: React.FC<ExploreServicesScreenProps> = ({
  onBack,
  onSelectService,
  onOpenHome,
  onOpenMyJobs,
  onOpenPostJob,
  onOpenChat,
  onOpenProfile,
}) => {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();
  const { language, isRTL } = useLanguage();
  const isUrdu = language === 'ur';

  const [searchQuery, setSearchQuery] = useState('');

  // Filter services based on search query
  const filteredServices = useMemo(() => {
    if (!searchQuery.trim()) return SERVICES;
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.nameUrdu.includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.descriptionUrdu.includes(q)
    );
  }, [searchQuery]);

  const handleGetService = (service: ServiceCategory) => {
    if (onSelectService) {
      onSelectService(service);
    } else if (onOpenPostJob) {
      onOpenPostJob();
    }
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? '#111827' : '#F9FAFB' },
      ]}
    >
      {/* Top Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + (Platform.OS === 'ios' ? 8 : 12),
            backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
            borderBottomColor: isDark ? '#374151' : '#E5E7EB',
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onBack}
          style={styles.headerBackBtn}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name={isRTL ? 'arrow-forward' : 'arrow-back'}
            size={24}
            color={isDark ? '#FFFFFF' : '#111827'}
          />
        </TouchableOpacity>

        <AppText
          variant="h3"
          weight="bold"
          color={isDark ? '#FFFFFF' : '#111827'}
          numberOfLines={1}
          align="center"
          style={styles.headerTitle}
        >
          {isUrdu ? 'ہماری تمام سروسز' : 'All Services'}
        </AppText>

        <View style={{ width: 38 }} />
      </View>

      {/* Search Input Bar */}
      <View
        style={[
          styles.searchBarWrap,
          {
            backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
            borderBottomColor: isDark ? '#374151' : '#E5E7EB',
          },
        ]}
      >
        <View
          style={[
            styles.searchInputBox,
            {
              backgroundColor: isDark ? '#111827' : '#F3F4F6',
              borderColor: isDark ? '#374151' : '#E5E7EB',
              flexDirection: isRTL ? 'row-reverse' : 'row',
            },
          ]}
        >
          <Image
            source={require('../../../assets/icons/more-search.png')}
            style={[
              styles.searchIconImg,
              {
                marginRight: isRTL ? 0 : 8,
                marginLeft: isRTL ? 8 : 0,
                tintColor: isDark ? '#9CA3AF' : '#6B7280',
              },
            ]}
            resizeMode="contain"
          />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder={
              isUrdu
                ? 'سروس تلاش کریں (الیکٹریشن، پلمبر...)'
                : 'Search service (Electrician, Plumber...)'
            }
            placeholderTextColor={isDark ? '#6B7280' : '#9CA3AF'}
            style={[
              styles.searchInput,
              {
                color: isDark ? '#FFFFFF' : '#111827',
                textAlign: isRTL ? 'right' : 'left',
                writingDirection: isRTL ? 'rtl' : 'ltr',
                fontFamily: 'MadaniArabic-Regular',
              },
            ]}
          />
          {Boolean(searchQuery) && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setSearchQuery('')}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons
                name="close-circle"
                size={18}
                color={isDark ? '#9CA3AF' : '#6B7280'}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Services List in Landscape Cards */}
      <ScrollView
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + 95 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {filteredServices.length === 0 ? (
          <View style={styles.emptyWrap}>
            <Ionicons name="search-outline" size={48} color="#9CA3AF" />
            <AppText
              variant="bodyLarge"
              weight="bold"
              color={isDark ? '#FFFFFF' : '#111827'}
              style={{ marginTop: 12 }}
            >
              {isUrdu ? 'کوئی سروس نہیں ملی' : 'No service found'}
            </AppText>
            <AppText
              variant="caption"
              color={isDark ? '#9CA3AF' : '#6B7280'}
              style={{ marginTop: 4 }}
            >
              {isUrdu
                ? 'براہ کرم کوئی دوسرا لفظ تلاش کریں'
                : 'Please try a different keyword'}
            </AppText>
          </View>
        ) : (
          filteredServices.map((service) => {
            const iconSource =
              SERVICE_ICONS[service.id] ||
              require('../../../assets/icons/service-electrician.png');

            return (
              <View
                key={service.id}
                style={[
                  styles.landscapeCard,
                  {
                    backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                    borderColor: isDark ? '#374151' : '#E5E7EB',
                  },
                ]}
              >
                {/* Upper row: Icon + Details */}
                <View
                  style={[
                    styles.cardHeaderRow,
                    { flexDirection: isRTL ? 'row-reverse' : 'row' },
                  ]}
                >
                  {/* Service Icon Box */}
                  <View
                    style={[
                      styles.serviceIconBox,
                      {
                        backgroundColor: isDark
                          ? 'rgba(220, 38, 38, 0.12)'
                          : '#FEF2F2',
                        marginRight: isRTL ? 0 : 12,
                        marginLeft: isRTL ? 12 : 0,
                      },
                    ]}
                  >
                    <Image
                      source={iconSource}
                      style={styles.serviceIconImg}
                      resizeMode="contain"
                    />
                  </View>

                  {/* Text Details Column */}
                  <View
                    style={[
                      styles.cardDetailsCol,
                      { alignItems: isRTL ? 'flex-end' : 'flex-start' },
                    ]}
                  >
                    <View
                      style={[
                        styles.titleRow,
                        { flexDirection: isRTL ? 'row-reverse' : 'row' },
                      ]}
                    >
                      <AppText
                        variant="bodyLarge"
                        weight="bold"
                        color={isDark ? '#FFFFFF' : '#111827'}
                        style={styles.serviceTitle}
                        numberOfLines={1}
                      >
                        {isUrdu ? service.nameUrdu : service.name}
                      </AppText>

                      {service.popular && (
                        <View
                          style={[
                            styles.popularBadge,
                            {
                              marginRight: isRTL ? 6 : 0,
                              marginLeft: isRTL ? 0 : 6,
                            },
                          ]}
                        >
                          <AppText
                            variant="caption"
                            weight="bold"
                            color="#DC2626"
                            style={{ fontSize: 10.5 }}
                          >
                            {isUrdu ? 'مقبول' : 'Popular'}
                          </AppText>
                        </View>
                      )}
                    </View>

                    {/* Description (2 lines max) */}
                    <AppText
                      variant="caption"
                      color={isDark ? '#9CA3AF' : '#6B7280'}
                      numberOfLines={2}
                      ellipsizeMode="tail"
                      style={[
                        styles.descriptionText,
                        { textAlign: isRTL ? 'right' : 'left' },
                      ]}
                    >
                      {isUrdu ? service.descriptionUrdu : service.description}
                    </AppText>
                  </View>
                </View>

                {/* Divider Line */}
                <View
                  style={[
                    styles.cardDivider,
                    { backgroundColor: isDark ? '#374151' : '#F3F4F6' },
                  ]}
                />

                {/* Bottom Row: Rate Tag & Get Service Button */}
                <View
                  style={[
                    styles.cardFooterRow,
                    { flexDirection: isRTL ? 'row-reverse' : 'row' },
                  ]}
                >
                  {/* Estimated Rate Badge */}
                  <View
                    style={[
                      styles.rateBadge,
                      {
                        backgroundColor: isDark ? '#111827' : '#F3F4F6',
                        borderColor: isDark ? '#374151' : '#E5E7EB',
                      },
                    ]}
                  >
                    <Ionicons
                      name="pricetag-outline"
                      size={12}
                      color={isDark ? '#9CA3AF' : '#6B7280'}
                      style={{
                        marginRight: isRTL ? 0 : 4,
                        marginLeft: isRTL ? 4 : 0,
                      }}
                    />
                    <AppText
                      variant="caption"
                      weight="semiBold"
                      color={isDark ? '#D1D5DB' : '#4B5563'}
                      style={{ fontSize: 11.5 }}
                    >
                      {service.averageRate}
                    </AppText>
                  </View>

                  {/* Get Service Button */}
                  <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={() => handleGetService(service)}
                    style={[
                      styles.getServiceBtn,
                      { flexDirection: isRTL ? 'row-reverse' : 'row' },
                    ]}
                  >
                    <AppText
                      variant="bodySmall"
                      weight="bold"
                      color="#FFFFFF"
                      style={{ fontSize: 12.5 }}
                    >
                      {isUrdu ? 'سروس حاصل کریں' : 'Get Service'}
                    </AppText>
                    <Ionicons
                      name={isRTL ? 'chevron-back' : 'chevron-forward'}
                      size={14}
                      color="#FFFFFF"
                      style={{
                        marginRight: isRTL ? 3 : 0,
                        marginLeft: isRTL ? 0 : 3,
                      }}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            );
          })
        )}
      </ScrollView>

      {/* Unified Bottom Tab Bar */}
      <CustomerBottomTabBar
        activeTab="home"
        onPressHome={() => (onOpenHome ? onOpenHome() : onBack())}
        onPressMyJobs={() => onOpenMyJobs?.()}
        onPressPostJob={() => onOpenPostJob?.()}
        onPressChat={() => onOpenChat?.()}
        onPressProfile={() => onOpenProfile?.()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerBackBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    flex: 1,
  },
  searchBarWrap: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  searchInputBox: {
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  searchIconImg: {
    width: 18,
    height: 18,
  },
  searchInput: {
    flex: 1,
    fontSize: 13.5,
    paddingVertical: 0,
  },
  listContent: {
    padding: 16,
    gap: 12,
  },
  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  landscapeCard: {
    borderRadius: 10,
    borderWidth: 1,
    padding: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeaderRow: {
    alignItems: 'flex-start',
  },
  serviceIconBox: {
    width: 58,
    height: 58,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceIconImg: {
    width: 44,
    height: 44,
  },
  cardDetailsCol: {
    flex: 1,
  },
  titleRow: {
    alignItems: 'center',
    marginBottom: 4,
  },
  serviceTitle: {
    fontSize: 15.5,
  },
  popularBadge: {
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
  },
  descriptionText: {
    fontSize: 12,
    lineHeight: 17,
  },
  cardDivider: {
    height: 1,
    marginVertical: 10,
  },
  cardFooterRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  getServiceBtn: {
    backgroundColor: '#DC2626',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 3,
  },
});

export default ExploreServicesScreen;
