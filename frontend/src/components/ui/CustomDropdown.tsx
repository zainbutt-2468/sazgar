import React, { useState, useMemo } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
  TextInput,
  Platform,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../theme/ThemeContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { borderRadius, shadows, spacing } from '../../theme/spacing';
import { AppText } from './Text';
import { Badge } from './Display';

export interface DropdownItem {
  id: string;
  name: string;
  nameUrdu?: string;
  subtitle?: string;
  subtitleUrdu?: string;
  category?: string;
  isPopular?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
}

export interface CustomDropdownProps {
  label?: string;
  placeholder?: string;
  items: DropdownItem[];
  selectedId?: string;
  onSelect: (item: DropdownItem) => void;
  categories?: { id: string; name: string; nameUrdu?: string }[];
  searchable?: boolean;
  searchPlaceholder?: string;
  containerStyle?: ViewStyle;
}

export const CustomDropdown: React.FC<CustomDropdownProps> = ({
  label,
  placeholder = 'Select an option',
  items,
  selectedId,
  onSelect,
  categories,
  searchable = true,
  searchPlaceholder = 'Search in English or اردو...',
  containerStyle,
}) => {
  const { colors, isDark } = useTheme();
  const { isRTL, language } = useLanguage();

  const [modalOpen, setModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const selectedItem = useMemo(() => {
    return items.find((it) => it.id === selectedId);
  }, [items, selectedId]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Category filter
      if (selectedCategory !== 'all' && item.category && item.category !== selectedCategory) {
        return false;
      }
      // Search filter
      if (!searchQuery.trim()) return true;
      const q = searchQuery.trim().toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchUrdu = item.nameUrdu ? item.nameUrdu.includes(q) : false;
      const matchSub = item.subtitle ? item.subtitle.toLowerCase().includes(q) : false;
      const matchSubUrdu = item.subtitleUrdu ? item.subtitleUrdu.includes(q) : false;
      return matchName || matchUrdu || matchSub || matchSubUrdu;
    });
  }, [items, searchQuery, selectedCategory]);

  const popularItems = useMemo(() => {
    return items.filter((it) => it.isPopular);
  }, [items]);

  const handleSelectItem = (item: DropdownItem) => {
    onSelect(item);
    setModalOpen(false);
    setSearchQuery('');
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <AppText variant="label" weight="medium" style={{ marginBottom: spacing.xs }}>
          {label}
        </AppText>
      )}

      {/* Main Trigger Box */}
      <TouchableOpacity
        activeOpacity={0.82}
        onPress={() => setModalOpen(true)}
        style={[
          styles.triggerBox,
          {
            backgroundColor: colors.inputBg,
            borderColor: selectedItem ? colors.primary : colors.border,
            borderWidth: selectedItem ? 1.4 : 1,
          },
        ]}
      >
        <View style={styles.triggerContent}>
          <Ionicons
            name="location-sharp"
            size={18}
            color={selectedItem ? colors.primary : colors.textMuted}
            style={{ marginRight: 8 }}
          />

          {selectedItem ? (
            <View style={styles.selectedItemRow}>
              <AppText variant="bodyMedium" weight="bold" color={colors.textMain}>
                {selectedItem.name}
              </AppText>
              {selectedItem.nameUrdu && (
                <AppText variant="bodyMedium" color={colors.primary} style={{ marginHorizontal: 6 }}>
                  ({selectedItem.nameUrdu})
                </AppText>
              )}
              {selectedItem.subtitle && (
                <Badge label={selectedItem.subtitle} variant="neutral" style={{ marginLeft: 4 }} />
              )}
            </View>
          ) : (
            <AppText variant="bodyMedium" color={colors.textSubtle}>
              {placeholder}
            </AppText>
          )}
        </View>

        <Ionicons name="chevron-down" size={19} color={colors.textMuted} />
      </TouchableOpacity>

      {/* Full Selector Modal */}
      <Modal
        visible={modalOpen}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setModalOpen(false)}
      >
        <SafeAreaView style={[styles.modalSafeArea, { backgroundColor: colors.background }]}>
          {/* Modal Header */}
          <View style={[styles.modalHeader, { borderBottomColor: colors.borderSubtle }]}>
            <View style={styles.modalTitleGroup}>
              <AppText variant="h3" weight="bold">
                {label || placeholder}
              </AppText>
              <AppText variant="caption" color={colors.textMuted}>
                {items.length} options available
              </AppText>
            </View>

            <TouchableOpacity
              onPress={() => setModalOpen(false)}
              style={[styles.modalCloseBtn, { backgroundColor: colors.surfaceHover }]}
            >
              <Ionicons name="close" size={20} color={colors.textMain} />
            </TouchableOpacity>
          </View>

          {/* Search Box */}
          {searchable && (
            <View style={styles.searchSection}>
              <View
                style={[
                  styles.searchBar,
                  {
                    backgroundColor: colors.inputBg,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Ionicons name="search" size={18} color={colors.primary} style={{ marginRight: 8 }} />
                <TextInput
                  placeholder={searchPlaceholder}
                  placeholderTextColor={colors.textSubtle}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  style={[styles.searchInput, { color: colors.textMain }]}
                  autoFocus={false}
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity onPress={() => setSearchQuery('')}>
                    <Ionicons name="close-circle" size={18} color={colors.textSubtle} />
                  </TouchableOpacity>
                )}
              </View>
            </View>
          )}

          {/* Category / Province Filters */}
          {categories && categories.length > 0 && (
            <View style={styles.categoriesBar}>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={[{ id: 'all', name: 'All Regions', nameUrdu: 'تمام علاقے' }, ...categories]}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingHorizontal: spacing.md }}
                renderItem={({ item }) => {
                  const isActive = selectedCategory === item.id;
                  return (
                    <TouchableOpacity
                      onPress={() => setSelectedCategory(item.id)}
                      style={[
                        styles.catPill,
                        {
                          backgroundColor: isActive ? colors.primary : colors.surface,
                          borderColor: isActive ? colors.primary : colors.border,
                        },
                      ]}
                    >
                      <AppText
                        variant="caption"
                        weight={isActive ? 'bold' : 'medium'}
                        color={isActive ? '#FFFFFF' : colors.textMain}
                      >
                        {language === 'ur' && item.nameUrdu ? item.nameUrdu : item.name}
                      </AppText>
                    </TouchableOpacity>
                  );
                }}
              />
            </View>
          )}

          {/* Quick Popular Items Chips */}
          {popularItems.length > 0 && !searchQuery && selectedCategory === 'all' && (
            <View style={styles.popularSection}>
              <AppText variant="caption" weight="bold" color={colors.textMuted} style={{ marginBottom: 8 }}>
                POPULAR CITIES / مشہور شہر
              </AppText>
              <View style={styles.popularChipsWrap}>
                {popularItems.slice(0, 8).map((pop) => (
                  <TouchableOpacity
                    key={pop.id}
                    onPress={() => handleSelectItem(pop)}
                    style={[
                      styles.quickChip,
                      {
                        backgroundColor: pop.id === selectedId ? colors.primaryLight : colors.surface,
                        borderColor: pop.id === selectedId ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    <AppText
                      variant="bodySmall"
                      weight="bold"
                      color={pop.id === selectedId ? colors.primary : colors.textMain}
                    >
                      {pop.name}
                    </AppText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Items List */}
          <FlatList
            data={filteredItems}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Ionicons name="search-outline" size={40} color={colors.textSubtle} />
                <AppText variant="bodyMedium" weight="bold" style={{ marginTop: 8 }}>
                  No matching city found
                </AppText>
                <AppText variant="caption" color={colors.textMuted}>
                  Try typing the city name in English or Urdu
                </AppText>
              </View>
            }
            renderItem={({ item }) => {
              const isSelected = item.id === selectedId;
              return (
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => handleSelectItem(item)}
                  style={[
                    styles.itemRow,
                    {
                      backgroundColor: isSelected ? colors.primaryLight : 'transparent',
                      borderBottomColor: colors.borderSubtle,
                    },
                  ]}
                >
                  <View style={styles.itemLeft}>
                    <View
                      style={[
                        styles.itemIconCircle,
                        {
                          backgroundColor: isSelected ? colors.primary : colors.surfaceHover,
                        },
                      ]}
                    >
                      <Ionicons
                        name="location-outline"
                        size={18}
                        color={isSelected ? '#FFFFFF' : colors.textMuted}
                      />
                    </View>

                    <View>
                      <AppText
                        variant="bodyMedium"
                        weight={isSelected ? 'bold' : 'semiBold'}
                        color={isSelected ? colors.primary : colors.textMain}
                      >
                        {item.name}
                      </AppText>
                      {item.subtitle && (
                        <AppText variant="caption" color={colors.textMuted}>
                          {item.subtitle}
                        </AppText>
                      )}
                    </View>
                  </View>

                  <View style={styles.itemRight}>
                    {item.nameUrdu && (
                      <AppText
                        variant="bodyMedium"
                        weight="bold"
                        color={isSelected ? colors.primary : colors.textMuted}
                        style={{ marginRight: 8 }}
                      >
                        {item.nameUrdu}
                      </AppText>
                    )}

                    {isSelected && (
                      <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
                    )}
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        </SafeAreaView>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.xs + 2,
    width: '100%',
  },
  triggerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    minHeight: 50,
  },
  triggerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  selectedItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  modalSafeArea: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  modalTitleGroup: {
    flex: 1,
  },
  modalCloseBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchSection: {
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.md,
    paddingHorizontal: 12,
    borderWidth: 1,
    height: 46,
  },
  searchInput: {
    flex: 1,
    fontSize: 14.5,
    paddingVertical: 6,
  },
  categoriesBar: {
    paddingBottom: 8,
  },
  catPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    marginRight: 8,
  },
  popularSection: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
  },
  popularChipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
  },
  listContent: {
    paddingBottom: 40,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  itemIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxl,
  },
});
