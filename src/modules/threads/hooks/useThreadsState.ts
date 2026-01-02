import { useAppSelector } from '../../../redux/hooks';
import type { RootState } from '../../../redux/store/store';

/**
 * Hook para acceder al estado completo de threads
 * @returns Estado completo del slice de threads
 */
export const useThreadsState = () => {
  return useAppSelector((state: RootState) => state.threads);
};
