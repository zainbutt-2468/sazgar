import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  FlatList,
  TouchableWithoutFeedback,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from '../ui/Text';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { fontFamilies } from '../../theme/typography';

export interface LocationItem {
  id: string;
  name: string;
  extra?: string;
}

export interface LocationPickerModalProps {
  visible: boolean;
  title: string;
  subtitle?: string;
  searchPlaceholder?: string;
  items: LocationItem[];
  selectedId?: string;
  onSelect: (item: LocationItem) => void;
  onClose: () => void;
}

export const LocationPickerModal: React.FC<LocationPickerModalProps> = ({
  visible,
  title,
  subtitle,
  searchPlaceholder = 'Search...',
  items,
  selectedId,
  onSelect,
  onClose,
}) => {
  const { colors, isDark } = useTheme();
  const { isRTL, language } = useLanguage();
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');

  // Reset search on open
  useEffect(() => {
    if (visible) {
      setSearchQuery('');
    }
  }, [visible]);

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return items;
    const q = searchQuery.trim().toLowerCase();
    return items.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        (item.extra && item.extra.toLowerCase().includes(q))
    );
  }, [items, searchQuery]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback>
            <View
              style={[
                styles.modalSheet,
                {
                  backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                  paddingBottom: insets.bottom > 0 ? insets.bottom + 14 : 22,
                },
              ]}
            >
              {/* Modal Header without drag bar */}
              <View
                style={[
                  styles.modalHeader,
                  { flexDirection: isRTL ? 'row-reverse' : 'row' },
                ]}
              >
                <View style={[styles.headerTitleWrap, { alignItems: isRTL ? 'flex-end' : 'flex-start' }]}>
                  <AppText
                    variant="h3"
                    weight="bold"
                    color={isDark ? '#FFFFFF' : '#111827'}
                    align={isRTL ? 'right' : 'left'}
                    style={{ fontSize: 18 }}
                  >
                    {title}
                  </AppText>
                  {subtitle ? (
                    <AppText
                      variant="caption"
                      color={isDark ? '#9CA3AF' : '#6B7280'}
                      align={isRTL ? 'right' : 'left'}
                      style={{ marginTop: 2 }}
                    >
                      {subtitle}
                    </AppText>
                  ) : null}
                </View>

                {/* Close Button */}
                <TouchableOpacity
                  onPress={onClose}
                  style={[
                    styles.modalCloseBtn,
                    { backgroundColor: isDark ? '#374151' : '#F3F4F6' },
                  ]}
                  activeOpacity={0.7}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Ionicons name="close" size={20} color={isDark ? '#D1D5DB' : '#6B7280'} />
                </TouchableOpacity>
              </View>

              {/* Search Bar with proper font & RTL alignment */}
              <View
                style={[
                  styles.searchContainer,
                  {
                    backgroundColor: isDark ? '#111827' : '#F9FAFB',
                    borderColor: isDark ? '#374151' : '#E5E7EB',
                    flexDirection: isRTL ? 'row-reverse' : 'row',
                  },
                ]}
              >
                <Ionicons
                  name="search"
                  size={18}
                  color={isDark ? '#6B7280' : '#9CA3AF'}
                  style={{ marginRight: isRTL ? 0 : 8, marginLeft: isRTL ? 8 : 0 }}
                />
                <TextInput
                  style={[
                    styles.searchInput,
                    {
                      color: isDark ? '#FFFFFF' : '#111827',
                      fontFamily: fontFamilies.regular,
                      textAlign: isRTL ? 'right' : 'left',
                    },
                  ]}
                  placeholder={searchPlaceholder}
                  placeholderTextColor={isDark ? '#6B7280' : '#9CA3AF'}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  autoCorrect={false}
                  autoCapitalize="none"
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity
                    onPress={() => setSearchQuery('')}
                    style={styles.clearSearchBtn}
                  >
                    <Ionicons name="close-circle" size={18} color={isDark ? '#6B7280' : '#9CA3AF'} />
                  </TouchableOpacity>
                )}
              </View>

              {/* List of items */}
              <FlatList
                data={filteredItems}
                keyExtractor={(item) => item.id}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                style={styles.list}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                  <View style={styles.emptyContainer}>
                    <Ionicons name="search-outline" size={36} color={isDark ? '#4B5563' : '#D1D5DB'} />
                    <AppText
                      variant="bodyMedium"
                      weight="medium"
                      color={isDark ? '#9CA3AF' : '#6B7280'}
                      style={{ marginTop: 8 }}
                      align="center"
                    >
                      {language === 'ur' ? 'کوئی مقام نہیں ملا' : 'No locations found'}
                    </AppText>
                    <AppText
                      variant="caption"
                      color={isDark ? '#6B7280' : '#9CA3AF'}
                      style={{ marginTop: 2 }}
                      align="center"
                    >
                      {language === 'ur' ? 'مختلف لفظ سے تلاش کریں' : 'Try searching with different keywords'}
                    </AppText>
                  </View>
                }
                renderItem={({ item }) => {
                  const isSelected = selectedId === item.id;
                  return (
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() => onSelect(item)}
                      style={[
                        styles.listItem,
                        {
                          flexDirection: isRTL ? 'row-reverse' : 'row',
                          borderBottomColor: isDark ? '#374151' : '#F3F4F6',
                        },
                        isSelected && [
                          styles.listItemSelected,
                          { backgroundColor: isDark ? '#372023' : '#FEF2F2' },
                        ],
                      ]}
                    >
                      {/* Location Name with increased font size */}
                      <View style={{ flex: 1, paddingVertical: 4 }}>
                        <AppText
                          variant="bodyLarge"
                          weight={isSelected ? 'bold' : 'medium'}
                          color={isSelected ? colors.primary : isDark ? '#F3F4F6' : '#1F2937'}
                          align={isRTL ? 'right' : 'left'}
                          style={{ fontSize: 17, lineHeight: 24 }}
                        >
                          {item.name}
                        </AppText>
                        {item.extra ? (
                          <AppText
                            variant="caption"
                            color={isDark ? '#9CA3AF' : '#6B7280'}
                            align={isRTL ? 'right' : 'left'}
                            style={{ marginTop: 2 }}
                          >
                            {item.extra}
                          </AppText>
                        ) : null}
                      </View>

                      {/* Checkmark or Chevron on Left in RTL, Right in LTR */}
                      {isSelected ? (
                        <View style={[styles.checkCircle, { backgroundColor: colors.primary }]}>
                          <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                        </View>
                      ) : (
                        <Ionicons
                          name={isRTL ? 'chevron-back' : 'chevron-forward'}
                          size={18}
                          color={isDark ? '#4B5563' : '#D1D5DB'}
                        />
                      )}
                    </TouchableOpacity>
                  );
                }}
              />
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 18,
    paddingHorizontal: 20,
    maxHeight: '80%',
    minHeight: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 12,
  },
  modalHeader: {
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
    gap: 12,
  },
  headerTitleWrap: {
    flex: 1,
  },
  modalCloseBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    height: 46,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
    height: '100%',
  },
  clearSearchBtn: {
    padding: 4,
  },
  list: {
    flexGrow: 0,
  },
  listContent: {
    paddingBottom: 20,
  },
  listItem: {
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderRadius: 8,
  },
  listItemSelected: {
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default LocationPickerModal;
