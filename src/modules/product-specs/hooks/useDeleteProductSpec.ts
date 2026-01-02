import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import {
  deleteProductSpecAsync,
  clearError,
} from '../../../redux/slice/product-specs';
import type { RootState } from '../../../redux/store/store';

/**
 * Hook para eliminar una ficha técnica
 * @returns Función para eliminar ficha técnica y estados de carga/error
 */
export const useDeleteProductSpec = () => {
  const dispatch = useAppDispatch();
  const productSpecsState = useAppSelector(
    (state: RootState) => state.productSpecs,
  );

  const deleteProductSpec = useCallback(
    (id: string) => {
      return dispatch(deleteProductSpecAsync(id));
    },
    [dispatch],
  );

  const clearDeleteError = useCallback(() => {
    dispatch(clearError('delete'));
  }, [dispatch]);

  return {
    // Acciones
    deleteProductSpec,
    clearError: clearDeleteError,

    // Estados de carga y error
    loading: productSpecsState.loading.delete,
    error: productSpecsState.error.delete,
  };
};
