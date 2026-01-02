import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import {
  adjustThreadStockAsync,
  clearError,
} from '../../../redux/slice/threads';
import type { AdjustStockDto } from '../types';
import type { RootState } from '../../../redux/store/store';

/**
 * Hook para ajustar el stock físico de un thread
 * @returns Función para ajustar stock y estados de carga/error
 */
export const useAdjustThreadStock = () => {
  const dispatch = useAppDispatch();
  const threadsState = useAppSelector((state: RootState) => state.threads);

  const adjustThreadStock = useCallback(
    (id: string, adjustStockDto: AdjustStockDto) => {
      return dispatch(adjustThreadStockAsync({ id, adjustStockDto }));
    },
    [dispatch],
  );

  const clearAdjustStockError = useCallback(() => {
    dispatch(clearError('adjustStock'));
  }, [dispatch]);

  return {
    // Acciones
    adjustThreadStock,
    clearError: clearAdjustStockError,

    // Estados de carga y error
    loading: threadsState.loading.adjustStock,
    error: threadsState.error.adjustStock,
  };
};
