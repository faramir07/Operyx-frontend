import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Input, Button, Text, Select } from '../../../components/common';
import { useResponsive } from '../../../hooks/useResponsive';
import { flattenStyle } from '../../../utils/styleHelpers';
import type { QueryProductSpecDto } from '../types';
import { Size } from '../types';
import { colors } from '../../../theme/colors';
import { spacingValues } from '../../../theme/spacing';

interface ProductSpecFiltersProps {
  filters: QueryProductSpecDto;
  onFiltersChange: (filters: QueryProductSpecDto) => void;
  onApplyFilters: () => void;
  onClearFilters: () => void;
}

/**
 * Opciones para el select de tallas
 */
const sizeOptions = [
  { label: '2-4', value: Size.SIZE_2_4 },
  { label: '4-6', value: Size.SIZE_4_6 },
  { label: '6-8', value: Size.SIZE_6_8 },
  { label: '8-10', value: Size.SIZE_8_10 },
  { label: '10-12', value: Size.SIZE_10_12 },
];

/**
 * Componente para filtrar la lista de fichas técnicas
 * Permite filtrar por código, nombre de archivo, talla y búsqueda general
 */
export const ProductSpecFilters: React.FC<ProductSpecFiltersProps> = ({
  filters,
  onFiltersChange,
  onApplyFilters,
  onClearFilters,
}) => {
  const { isWeb, isTablet } = useResponsive();
  const [localFilters, setLocalFilters] =
    useState<QueryProductSpecDto>(filters);
  const [isExpanded, setIsExpanded] = useState(false);

  const updateFilter = (
    key: keyof QueryProductSpecDto,
    value: string | Size | undefined,
  ) => {
    const newFilters = {
      ...localFilters,
      [key]: value || undefined,
    };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleApply = () => {
    onApplyFilters();
    setIsExpanded(false);
  };

  const handleClear = () => {
    const clearedFilters: QueryProductSpecDto = {};
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
    onClearFilters();
  };

  const hasActiveFilters = Boolean(
    localFilters.code ||
    localFilters.fileName ||
    localFilters.size ||
    localFilters.search,
  );

  if (!isExpanded) {
    return (
      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => setIsExpanded(true)}
          style={styles.toggleButton}
        >
          <Card padding={spacingValues.sm}>
            <View style={styles.toggleContent}>
              <Text variant="body" style={styles.toggleText}>
                {hasActiveFilters ? 'Filtros Activos' : 'Filtros'}
              </Text>
              {hasActiveFilters && (
                <View style={styles.badge}>
                  <Text variant="small" style={styles.badgeText}>
                    {
                      Object.keys(localFilters).filter(
                        (key) => localFilters[key as keyof QueryProductSpecDto],
                      ).length
                    }
                  </Text>
                </View>
              )}
            </View>
          </Card>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Card padding={isWeb ? spacingValues.lg : spacingValues.md}>
        <View style={styles.header}>
          <Text variant="h3" style={styles.title}>
            Filtros
          </Text>
          <TouchableOpacity
            onPress={() => setIsExpanded(false)}
            style={styles.closeButton}
          >
            <Text variant="body" style={styles.closeText}>
              ✕
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={flattenStyle([
            styles.inputsContainer,
            isWeb || isTablet ? styles.inputsContainerGrid : null,
          ])}
        >
          <View style={isWeb || isTablet ? styles.inputGridFull : undefined}>
            <Input
              label="Búsqueda General"
              value={localFilters.search || ''}
              onChangeText={(value) => updateFilter('search', value)}
              placeholder="Buscar por código, nombre de archivo..."
            />
          </View>

          <View style={isWeb || isTablet ? styles.inputGridItem : undefined}>
            <Input
              label="Código"
              value={localFilters.code || ''}
              onChangeText={(value) => updateFilter('code', value)}
              placeholder="Ej: FT-001"
            />
          </View>

          <View style={isWeb || isTablet ? styles.inputGridItem : undefined}>
            <Input
              label="Nombre de Archivo"
              value={localFilters.fileName || ''}
              onChangeText={(value) => updateFilter('fileName', value)}
              placeholder="Ej: ficha-media-deportiva.pdf"
            />
          </View>

          <View style={isWeb || isTablet ? styles.inputGridItem : undefined}>
            <Select
              label="Talla"
              options={sizeOptions}
              value={localFilters.size || ''}
              onValueChange={(value) =>
                updateFilter('size', value ? (value as Size) : undefined)
              }
              placeholder="Todas las tallas"
            />
          </View>
        </View>

        <View style={styles.actions}>
          <Button
            title="Aplicar"
            onPress={handleApply}
            variant="primary"
            style={styles.applyButton}
          />
          {hasActiveFilters && (
            <Button
              title="Limpiar"
              onPress={handleClear}
              variant="outline"
              style={styles.clearButton}
            />
          )}
        </View>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacingValues.md,
  },
  toggleButton: {
    width: '100%',
  },
  toggleContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleText: {
    color: colors.text.primary,
    fontWeight: '500',
  },
  badge: {
    backgroundColor: colors.primary.orange,
    borderRadius: 12,
    paddingHorizontal: spacingValues.sm,
    paddingVertical: 2,
    minWidth: 24,
    alignItems: 'center',
  },
  badgeText: {
    color: colors.base.white,
    fontWeight: '600',
    fontSize: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacingValues.md,
  },
  title: {
    color: colors.primary.blue,
    fontWeight: '600',
  },
  closeButton: {
    padding: spacingValues.xs,
  },
  closeText: {
    color: colors.text.secondary,
    fontSize: 20,
    fontWeight: '600',
  },
  inputsContainer: {
    marginBottom: spacingValues.md,
  },
  inputsContainerGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacingValues.sm,
  },
  inputGridFull: {
    width: '100%',
    paddingHorizontal: spacingValues.sm,
  },
  inputGridItem: {
    flex: 1,
    minWidth: 200,
    paddingHorizontal: spacingValues.sm,
  },
  actions: {
    flexDirection: 'row',
    marginTop: spacingValues.sm,
  },
  applyButton: {
    flex: 1,
    marginRight: spacingValues.sm,
  },
  clearButton: {
    flex: 1,
    marginLeft: spacingValues.sm,
  },
});
