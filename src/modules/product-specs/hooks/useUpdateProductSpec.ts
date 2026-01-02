import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import {
  updateProductSpecAsync,
  clearError,
} from '../../../redux/slice/product-specs';
import type { UpdateProductSpecDto } from '../types';
import type { RootState } from '../../../redux/store/store';

/**
 * Hook para actualizar una ficha técnica
 * @returns Función para actualizar ficha técnica y estados de carga/error
 */
export const useUpdateProductSpec = () => {
  const dispatch = useAppDispatch();
  const productSpecsState = useAppSelector(
    (state: RootState) => state.productSpecs,
  );

  const updateProductSpec = useCallback(
    (id: string, updateProductSpecDto: UpdateProductSpecDto) => {
      return dispatch(updateProductSpecAsync({ id, updateProductSpecDto }));
    },
    [dispatch],
  );

  const clearUpdateError = useCallback(() => {
    dispatch(clearError('update'));
  }, [dispatch]);

  return {
    // Acciones
    updateProductSpec,
    clearError: clearUpdateError,

    // Estados de carga y error
    loading: productSpecsState.loading.update,
    error: productSpecsState.error.update,
  };
};
