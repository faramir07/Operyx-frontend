import { useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import {
  fetchThreadByIdAsync,
  clearSelectedThread,
} from '../../../redux/slice/threads';
import type { RootState } from '../../../redux/store/store';

/**
 * Hook para gestionar un thread específico
 * @param id - ID del thread a obtener (opcional, si se proporciona se fetch automáticamente)
 * @returns Thread seleccionado, función para fetch y estados de carga/error
 */
export const useThread = (id?: string) => {
  const dispatch = useAppDispatch();
  const threadsState = useAppSelector((state: RootState) => state.threads);

  const fetchThread = useCallback(
    (threadId: string) => {
      return dispatch(fetchThreadByIdAsync(threadId));
    },
    [dispatch],
  );

  const clear = useCallback(() => {
    dispatch(clearSelectedThread());
  }, [dispatch]);

  // Fetch automático si se proporciona id
  useEffect(() => {
    if (id) {
      fetchThread(id);
    }
    // Cleanup: limpiar thread seleccionado al desmontar si se usó con id
    return () => {
      if (id) {
        clear();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  return {
    // Estado
    thread: threadsState.selectedThread,

    // Acciones
    fetchThread,
    clearSelectedThread: clear,

    // Estados de carga y error
    loading: threadsState.loading.detail,
    error: threadsState.error.detail,
  };
};
