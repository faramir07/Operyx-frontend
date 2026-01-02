import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import { fetchThreadsAsync } from '../../../redux/slice/threads';
import type { QueryThreadDto } from '../types';
import type { RootState } from '../../../redux/store/store';

/**
 * Hook para gestionar la lista de threads
 * @returns Estado de la lista, función para fetch y estados de carga/error
 */
export const useThreads = () => {
  const dispatch = useAppDispatch();
  const threadsState = useAppSelector((state: RootState) => state.threads);

  const fetchThreads = useCallback(
    (queryParams?: QueryThreadDto) => {
      return dispatch(fetchThreadsAsync(queryParams));
    },
    [dispatch],
  );

  return {
    // Estado
    threads: threadsState.items,
    pagination: threadsState.pagination,
    filters: threadsState.filters,

    // Acciones
    fetchThreads,

    // Estados de carga y error
    loading: threadsState.loading.list,
    error: threadsState.error.list,
  };
};
