import { useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import {
  fetchProductSpecByIdAsync,
  clearSelectedProductSpec,
} from '../../../redux/slice/product-specs';
import type { RootState } from '../../../redux/store/store';

/**
 * Hook para gestionar una ficha técnica específica
 * @param id - ID de la ficha técnica a obtener (opcional, si se proporciona se fetch automáticamente)
 * @returns Ficha técnica seleccionada, función para fetch y estados de carga/error
 */
export const useProductSpec = (id?: string) => {
  const dispatch = useAppDispatch();
  const productSpecsState = useAppSelector(
    (state: RootState) => state.productSpecs,
  );

  const fetchProductSpec = useCallback(
    (productSpecId: string) => {
      return dispatch(fetchProductSpecByIdAsync(productSpecId));
    },
    [dispatch],
  );

  const clear = useCallback(() => {
    dispatch(clearSelectedProductSpec());
  }, [dispatch]);

  // Fetch automático si se proporciona id
  useEffect(() => {
    if (id) {
      fetchProductSpec(id);
    }
    // Cleanup: limpiar ficha técnica seleccionada al desmontar si se usó con id
    return () => {
      if (id) {
        clear();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  return {
    // Estado
    productSpec: productSpecsState.selectedProductSpec,

    // Acciones
    fetchProductSpec,
    clearSelectedProductSpec: clear,

    // Estados de carga y error
    loading: productSpecsState.loading.detail,
    error: productSpecsState.error.detail,
  };
};
