import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import { updateThreadAsync, clearError } from '../../../redux/slice/threads';
import type { UpdateThreadDto } from '../types';
import type { RootState } from '../../../redux/store/store';

/**
 * Hook para actualizar un thread
 * @returns Función para actualizar thread y estados de carga/error
 */
export const useUpdateThread = () => {
  const dispatch = useAppDispatch();
  const threadsState = useAppSelector((state: RootState) => state.threads);

  const updateThread = useCallback(
    (id: string, updateThreadDto: UpdateThreadDto) => {
      return dispatch(updateThreadAsync({ id, updateThreadDto }));
    },
    [dispatch],
  );

  const clearUpdateError = useCallback(() => {
    dispatch(clearError('update'));
  }, [dispatch]);

  return {
    // Acciones
    updateThread,
    clearError: clearUpdateError,

    // Estados de carga y error
    loading: threadsState.loading.update,
    error: threadsState.error.update,
  };
};
