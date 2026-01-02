import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Container, Text, Button } from '../../../components/common';
import { ProductSpecCard, ProductSpecFilters } from '../components';
import { useProductSpecs } from '../hooks';
import { useResponsive } from '../../../hooks/useResponsive';
import { flattenStyle } from '../../../utils/styleHelpers';
import type { QueryProductSpecDto } from '../types';
import type { RootStackParamList } from '../../../types/navigation.types';
import { colors } from '../../../theme/colors';
import { spacingValues } from '../../../theme/spacing';

type ProductSpecListScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ProductSpecList'
>;

export const ProductSpecListScreen: React.FC = () => {
  const navigation = useNavigation<ProductSpecListScreenNavigationProp>();
  const { isWeb } = useResponsive();
  const [filters, setFilters] = useState<QueryProductSpecDto>({
    page: 1,
    limit: 10,
  });

  const { productSpecs, pagination, fetchProductSpecs, loading, error } =
    useProductSpecs();

  // Cargar datos cuando la pantalla recibe foco (al volver de crear/editar)
  useFocusEffect(
    React.useCallback(() => {
      fetchProductSpecs(filters);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [fetchProductSpecs]),
  );

  const handleApplyFilters = () => {
    fetchProductSpecs({ ...filters, page: 1 });
  };

  const handleClearFilters = () => {
    const clearedFilters: QueryProductSpecDto = { page: 1, limit: 10 };
    setFilters(clearedFilters);
    fetchProductSpecs(clearedFilters);
  };

  const handleRefresh = () => {
    fetchProductSpecs(filters);
  };

  const handleLoadMore = () => {
    if (pagination.page < pagination.totalPages && !loading) {
      const newFilters = { ...filters, page: (filters.page || 1) + 1 };
      setFilters(newFilters);
      fetchProductSpecs(newFilters);
    }
  };

  const handleProductSpecPress = (productSpecId: string) => {
    navigation.navigate('ProductSpecDetail', { id: productSpecId });
  };

  const handleCreatePress = () => {
    navigation.navigate('ProductSpecCreate');
  };

  const renderItem = ({ item }: { item: any }) => (
    <ProductSpecCard
      productSpec={item}
      onPress={() => handleProductSpecPress(item.id)}
      style={styles.card}
    />
  );

  const renderFooter = () => {
    if (!loading || pagination.page >= pagination.totalPages) {
      return null;
    }
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color={colors.primary.orange} />
      </View>
    );
  };

  return (
    <Container safeArea style={styles.container}>
      <View
        style={flattenStyle([styles.header, isWeb ? styles.headerWeb : null])}
      >
        <Text variant="h1" style={styles.title}>
          Fichas Técnicas
        </Text>
        <Button
          title="+ Nueva"
          onPress={handleCreatePress}
          variant="primary"
          style={styles.createButton}
        />
      </View>

      <ProductSpecFilters
        filters={filters}
        onFiltersChange={setFilters}
        onApplyFilters={handleApplyFilters}
        onClearFilters={handleClearFilters}
      />

      {error && (
        <View style={styles.errorContainer}>
          <Text variant="body" style={styles.errorText}>
            {error}
          </Text>
        </View>
      )}

      {loading && productSpecs.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary.orange} />
          <Text variant="body" style={styles.loadingText}>
            Cargando fichas técnicas...
          </Text>
        </View>
      ) : productSpecs.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text variant="h3" style={styles.emptyTitle}>
            No hay fichas técnicas
          </Text>
          <Text variant="body" style={styles.emptyText}>
            Comienza creando tu primera ficha técnica
          </Text>
          <Button
            title="Crear Ficha Técnica"
            onPress={handleCreatePress}
            variant="primary"
            style={styles.emptyButton}
          />
        </View>
      ) : (
        <FlatList
          data={productSpecs}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
          refreshControl={
            <RefreshControl
              refreshing={loading && productSpecs.length > 0}
              onRefresh={handleRefresh}
              tintColor={colors.primary.orange}
            />
          }
          numColumns={isWeb ? 2 : 1}
          columnWrapperStyle={isWeb ? styles.columnWrapper : undefined}
        />
      )}

      {pagination.totalPages > 1 && (
        <View style={styles.paginationInfo}>
          <Text variant="caption" style={styles.paginationText}>
            Página {pagination.page} de {pagination.totalPages} (
            {pagination.total} fichas técnicas)
          </Text>
        </View>
      )}
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacingValues.md,
    paddingVertical: spacingValues.md,
    backgroundColor: colors.base.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  headerWeb: {
    paddingHorizontal: spacingValues.xl,
  },
  title: {
    color: colors.primary.blue,
    fontWeight: '600',
    flex: 1,
  },
  createButton: {
    marginLeft: spacingValues.md,
  },
  card: {
    marginBottom: spacingValues.md,
  },
  listContent: {
    padding: spacingValues.md,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    paddingHorizontal: spacingValues.sm,
  },
  footer: {
    paddingVertical: spacingValues.lg,
    alignItems: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacingValues.xl,
  },
  loadingText: {
    color: colors.text.secondary,
    marginTop: spacingValues.md,
  },
  errorContainer: {
    backgroundColor: colors.status.error,
    padding: spacingValues.md,
    marginHorizontal: spacingValues.md,
    marginTop: spacingValues.sm,
    borderRadius: 8,
  },
  errorText: {
    color: colors.base.white,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacingValues.xl,
  },
  emptyTitle: {
    color: colors.text.primary,
    marginBottom: spacingValues.sm,
  },
  emptyText: {
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacingValues.lg,
  },
  emptyButton: {
    minWidth: 200,
  },
  paginationInfo: {
    padding: spacingValues.md,
    backgroundColor: colors.base.white,
    borderTopWidth: 1,
    borderTopColor: colors.gray.light,
    alignItems: 'center',
  },
  paginationText: {
    color: colors.text.secondary,
  },
});
