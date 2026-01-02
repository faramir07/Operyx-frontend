import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import {
  registerStockMovementAsync,
  clearError,
} from '../../../redux/slice/threads';
import type { StockMovementDto } from '../types';
import type { RootState } from '../../../redux/store/store';

/**
 * Hook para registrar movimientos de stock
 * @returns Función para registrar movimiento y estados de carga/error
 */
export const useRegisterStockMovement = () => {
  const dispatch = useAppDispatch();
  const threadsState = useAppSelector((state: RootState) => state.threads);

  const registerStockMovement = useCallback(
    (id: string, movementDto: StockMovementDto) => {
      return dispatch(registerStockMovementAsync({ id, movementDto }));
    },
    [dispatch],
  );

  const clearMovementError = useCallback(() => {
    dispatch(clearError('movement'));
  }, [dispatch]);

  return {
    // Acciones
    registerStockMovement,
    clearError: clearMovementError,

    // Estados de carga y error
    loading: threadsState.loading.movement,
    error: threadsState.error.movement,
  };
};
