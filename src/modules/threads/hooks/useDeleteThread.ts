import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import { deleteThreadAsync, clearError } from '../../../redux/slice/threads';
import type { RootState } from '../../../redux/store/store';

/**
 * Hook para eliminar un thread
 * @returns Función para eliminar thread y estados de carga/error
 */
export const useDeleteThread = () => {
  const dispatch = useAppDispatch();
  const threadsState = useAppSelector((state: RootState) => state.threads);

  const deleteThread = useCallback(
    (id: string) => {
      return dispatch(deleteThreadAsync(id));
    },
    [dispatch],
  );

  const clearDeleteError = useCallback(() => {
    dispatch(clearError('delete'));
  }, [dispatch]);

  return {
    // Acciones
    deleteThread,
    clearError: clearDeleteError,

    // Estados de carga y error
    loading: threadsState.loading.delete,
    error: threadsState.error.delete,
  };
};
