import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import { createThreadAsync, clearError } from '../../../redux/slice/threads';
import type { CreateThreadDto } from '../types';
import type { RootState } from '../../../redux/store/store';

/**
 * Hook para crear un thread
 * @returns Función para crear thread y estados de carga/error
 */
export const useCreateThread = () => {
  const dispatch = useAppDispatch();
  const threadsState = useAppSelector((state: RootState) => state.threads);

  const createThread = useCallback(
    (createThreadDto: CreateThreadDto) => {
      return dispatch(createThreadAsync(createThreadDto));
    },
    [dispatch],
  );

  const clearCreateError = useCallback(() => {
    dispatch(clearError('create'));
  }, [dispatch]);

  return {
    // Acciones
    createThread,
    clearError: clearCreateError,

    // Estados de carga y error
    loading: threadsState.loading.create,
    error: threadsState.error.create,
  };
};
