import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import { fetchProductSpecsAsync } from '../../../redux/slice/product-specs';
import type { QueryProductSpecDto } from '../types';
import type { RootState } from '../../../redux/store/store';

/**
 * Hook para gestionar la lista de fichas técnicas
 * @returns Estado de la lista, función para fetch y estados de carga/error
 */
export const useProductSpecs = () => {
  const dispatch = useAppDispatch();
  const productSpecsState = useAppSelector(
    (state: RootState) => state.productSpecs,
  );

  const fetchProductSpecs = useCallback(
    (queryParams?: QueryProductSpecDto) => {
      return dispatch(fetchProductSpecsAsync(queryParams));
    },
    [dispatch],
  );

  return {
    // Estado
    productSpecs: productSpecsState.items,
    pagination: productSpecsState.pagination,
    filters: productSpecsState.filters,

    // Acciones
    fetchProductSpecs,

    // Estados de carga y error
    loading: productSpecsState.loading.list,
    error: productSpecsState.error.list,
  };
};
