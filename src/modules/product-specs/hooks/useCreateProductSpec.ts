import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import {
  createProductSpecAsync,
  clearError,
} from '../../../redux/slice/product-specs';
import type { CreateProductSpecDto } from '../types';
import type { RootState } from '../../../redux/store/store';

/**
 * Hook para crear una ficha técnica
 * @returns Función para crear ficha técnica y estados de carga/error
 */
export const useCreateProductSpec = () => {
  const dispatch = useAppDispatch();
  const productSpecsState = useAppSelector(
    (state: RootState) => state.productSpecs,
  );

  const createProductSpec = useCallback(
    (createProductSpecDto: CreateProductSpecDto) => {
      return dispatch(createProductSpecAsync(createProductSpecDto));
    },
    [dispatch],
  );

  const clearCreateError = useCallback(() => {
    dispatch(clearError('create'));
  }, [dispatch]);

  return {
    // Acciones
    createProductSpec,
    clearError: clearCreateError,

    // Estados de carga y error
    loading: productSpecsState.loading.create,
    error: productSpecsState.error.create,
  };
};
