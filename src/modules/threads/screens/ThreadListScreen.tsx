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
import { ThreadCard, ThreadFilters } from '../components';
import { useThreads } from '../hooks';
import { useResponsive } from '../../../hooks/useResponsive';
import { flattenStyle } from '../../../utils/styleHelpers';
import type { QueryThreadDto } from '../types';
import type { RootStackParamList } from '../../../types/navigation.types';
import { colors } from '../../../theme/colors';
import { spacingValues } from '../../../theme/spacing';

type ThreadListScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ThreadList'
>;

export const ThreadListScreen: React.FC = () => {
  const navigation = useNavigation<ThreadListScreenNavigationProp>();
  const { isWeb } = useResponsive();
  const [filters, setFilters] = useState<QueryThreadDto>({
    page: 1,
    limit: 10,
  });

  const { threads, pagination, fetchThreads, loading, error } = useThreads();

  // Cargar datos cuando la pantalla recibe foco (al volver de crear/editar)
  useFocusEffect(
    React.useCallback(() => {
      fetchThreads(filters);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [fetchThreads]),
  );

  const handleApplyFilters = () => {
    fetchThreads({ ...filters, page: 1 });
  };

  const handleClearFilters = () => {
    const clearedFilters: QueryThreadDto = { page: 1, limit: 10 };
    setFilters(clearedFilters);
    fetchThreads(clearedFilters);
  };

  const handleRefresh = () => {
    fetchThreads(filters);
  };

  const handleLoadMore = () => {
    if (pagination.page < pagination.totalPages && !loading) {
      const newFilters = { ...filters, page: (filters.page || 1) + 1 };
      setFilters(newFilters);
      fetchThreads(newFilters);
    }
  };

  const handleThreadPress = (threadId: string) => {
    navigation.navigate('ThreadDetail', { id: threadId });
  };

  const handleCreatePress = () => {
    navigation.navigate('ThreadCreate');
  };

  const renderItem = ({ item }: { item: any }) => (
    <ThreadCard
      thread={item}
      onPress={() => handleThreadPress(item.id)}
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
        <Text
          variant="h1"
          style={
            flattenStyle([styles.title, isWeb ? styles.titleWeb : null]) as any
          }
        >
          Inventario de Materia Prima
        </Text>
        <Button
          title="+ Nuevo"
          onPress={handleCreatePress}
          size="small"
          style={styles.createButton}
        />
      </View>

      <ThreadFilters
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

      {threads.length === 0 && !loading ? (
        <View style={styles.emptyContainer}>
          <Text variant="h3" style={styles.emptyTitle}>
            No se encontraron hilos
          </Text>
          <Text variant="body" style={styles.emptyText}>
            Intenta ajustar los filtros o crear un nuevo hilo
          </Text>
          <Button
            title="Crear Hilo"
            onPress={handleCreatePress}
            variant="primary"
            style={styles.emptyButton}
          />
        </View>
      ) : (
        <FlatList
          data={threads}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={flattenStyle([
            styles.list,
            threads.length === 0 ? styles.listEmpty : null,
          ])}
          refreshControl={
            <RefreshControl
              refreshing={loading && pagination.page === 1}
              onRefresh={handleRefresh}
              tintColor={colors.primary.orange}
              colors={[colors.primary.orange]}
            />
          }
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
          ListEmptyComponent={
            loading && pagination.page === 1 ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary.orange} />
                <Text variant="body" style={styles.loadingText}>
                  Cargando hilos...
                </Text>
              </View>
            ) : null
          }
        />
      )}

      {pagination.totalPages > 1 && (
        <View style={styles.pagination}>
          <Text variant="caption" style={styles.paginationText}>
            Página {pagination.page} de {pagination.totalPages} (
            {pagination.total} resultados)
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
    marginBottom: spacingValues.md,
    paddingTop: spacingValues.md,
  },
  headerWeb: {
    marginBottom: spacingValues.lg,
    paddingTop: spacingValues.lg,
  },
  title: {
    color: colors.primary.blue,
    marginBottom: spacingValues.md,
  },
  titleWeb: {
    fontSize: 28,
  },
  createButton: {
    alignSelf: 'flex-start',
  },
  list: {
    paddingBottom: spacingValues.md,
  },
  card: {
    marginBottom: spacingValues.md,
  },
  footer: {
    paddingVertical: spacingValues.md,
    alignItems: 'center',
  },
  errorContainer: {
    backgroundColor: colors.status.error,
    padding: spacingValues.md,
    borderRadius: 8,
    marginBottom: spacingValues.md,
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
    textAlign: 'center',
  },
  emptyText: {
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacingValues.lg,
  },
  emptyButton: {
    minWidth: 150,
  },
  listEmpty: {
    flexGrow: 1,
  },
  loadingContainer: {
    paddingVertical: spacingValues.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: colors.text.secondary,
    marginTop: spacingValues.md,
  },
  pagination: {
    padding: spacingValues.md,
    alignItems: 'center',
    backgroundColor: colors.base.white,
    borderTopWidth: 1,
    borderTopColor: colors.gray.light,
  },
  paginationText: {
    color: colors.text.secondary,
  },
});
