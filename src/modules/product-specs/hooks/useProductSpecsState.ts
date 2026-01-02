import { useAppSelector } from '../../../redux/hooks';
import type { RootState } from '../../../redux/store/store';

/**
 * Hook para acceder al estado completo de product specs
 * @returns Estado completo del slice de product specs
 */
export const useProductSpecsState = () => {
  return useAppSelector((state: RootState) => state.productSpecs);
};
