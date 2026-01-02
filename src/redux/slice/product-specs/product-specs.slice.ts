import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type {
  ProductSpec,
  QueryProductSpecDto,
  CreateProductSpecDto,
  UpdateProductSpecDto,
} from '../../../modules/product-specs/types';
import {
  fetchProductSpecsAsync,
  fetchProductSpecByIdAsync,
  createProductSpecAsync,
  updateProductSpecAsync,
  deleteProductSpecAsync,
} from './product-specs.thunks';

/**
 * Estado inicial del slice de Product Specs
 */
interface ProductSpecsState {
  // Lista de fichas técnicas
  items: ProductSpec[];
  selectedProductSpec: ProductSpec | null;

  // Paginación
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };

  // Filtros aplicados
  filters: QueryProductSpecDto | null;

  // Estados de carga
  loading: {
    list: boolean;
    detail: boolean;
    create: boolean;
    update: boolean;
    delete: boolean;
  };

  // Errores
  error: {
    list: string | null;
    detail: string | null;
    create: string | null;
    update: string | null;
    delete: string | null;
  };
}

const initialState: ProductSpecsState = {
  items: [],
  selectedProductSpec: null,
  pagination: {
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
  },
  filters: null,
  loading: {
    list: false,
    detail: false,
    create: false,
    update: false,
    delete: false,
  },
  error: {
    list: null,
    detail: null,
    create: null,
    update: null,
    delete: null,
  },
};

/**
 * Slice de Redux para gestionar el estado de Product Specs
 */
const productSpecsSlice = createSlice({
  name: 'productSpecs',
  initialState,
  reducers: {
    /**
     * Limpiar ficha técnica seleccionada
     */
    clearSelectedProductSpec: (state) => {
      state.selectedProductSpec = null;
    },

    /**
     * Limpiar errores
     */
    clearError: (
      state,
      action: PayloadAction<keyof ProductSpecsState['error']>,
    ) => {
      state.error[action.payload] = null;
    },

    /**
     * Limpiar todos los errores
     */
    clearAllErrors: (state) => {
      Object.keys(state.error).forEach((key) => {
        state.error[key as keyof ProductSpecsState['error']] = null;
      });
    },

    /**
     * Actualizar ficha técnica en la lista (después de update)
     */
    updateProductSpecInList: (state, action: PayloadAction<ProductSpec>) => {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id,
      );
      if (index !== -1) {
        state.items[index] = action.payload;
      }
      // Si es la ficha técnica seleccionada, actualizarla también
      if (state.selectedProductSpec?.id === action.payload.id) {
        state.selectedProductSpec = action.payload;
      }
    },

    /**
     * Remover ficha técnica de la lista
     */
    removeProductSpecFromList: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      // Si es la ficha técnica seleccionada, limpiarla
      if (state.selectedProductSpec?.id === action.payload) {
        state.selectedProductSpec = null;
      }
    },
  },
  extraReducers: (builder) => {
    // Fetch product specs list
    builder
      .addCase(fetchProductSpecsAsync.pending, (state) => {
        state.loading.list = true;
        state.error.list = null;
      })
      .addCase(fetchProductSpecsAsync.fulfilled, (state, action) => {
        state.loading.list = false;
        state.items = action.payload.items;
        state.pagination = {
          total: action.payload.total,
          page: action.payload.page,
          limit: action.payload.limit,
          totalPages: action.payload.totalPages,
        };
        state.filters = action.meta.arg || null;
      })
      .addCase(fetchProductSpecsAsync.rejected, (state, action) => {
        state.loading.list = false;
        state.error.list =
          action.error.message || 'Error al cargar la lista de fichas técnicas';
      });

    // Fetch product spec by ID
    builder
      .addCase(fetchProductSpecByIdAsync.pending, (state) => {
        state.loading.detail = true;
        state.error.detail = null;
      })
      .addCase(fetchProductSpecByIdAsync.fulfilled, (state, action) => {
        state.loading.detail = false;
        state.selectedProductSpec = action.payload;
        // Actualizar también en la lista si existe
        const index = state.items.findIndex(
          (item) => item.id === action.payload.id,
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(fetchProductSpecByIdAsync.rejected, (state, action) => {
        state.loading.detail = false;
        state.error.detail =
          action.error.message || 'Error al cargar la ficha técnica';
      });

    // Create product spec
    builder
      .addCase(createProductSpecAsync.pending, (state) => {
        state.loading.create = true;
        state.error.create = null;
      })
      .addCase(createProductSpecAsync.fulfilled, (state, action) => {
        state.loading.create = false;
        state.items.unshift(action.payload); // Agregar al inicio
        state.pagination.total += 1;
      })
      .addCase(createProductSpecAsync.rejected, (state, action) => {
        state.loading.create = false;
        state.error.create =
          action.error.message || 'Error al crear la ficha técnica';
      });

    // Update product spec
    builder
      .addCase(updateProductSpecAsync.pending, (state) => {
        state.loading.update = true;
        state.error.update = null;
      })
      .addCase(updateProductSpecAsync.fulfilled, (state, action) => {
        state.loading.update = false;
        const index = state.items.findIndex(
          (item) => item.id === action.payload.id,
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        if (state.selectedProductSpec?.id === action.payload.id) {
          state.selectedProductSpec = action.payload;
        }
      })
      .addCase(updateProductSpecAsync.rejected, (state, action) => {
        state.loading.update = false;
        state.error.update =
          action.error.message || 'Error al actualizar la ficha técnica';
      });

    // Delete product spec
    builder
      .addCase(deleteProductSpecAsync.pending, (state) => {
        state.loading.delete = true;
        state.error.delete = null;
      })
      .addCase(deleteProductSpecAsync.fulfilled, (state, action) => {
        state.loading.delete = false;
        state.items = state.items.filter((item) => item.id !== action.meta.arg);
        state.pagination.total -= 1;
        if (state.selectedProductSpec?.id === action.meta.arg) {
          state.selectedProductSpec = null;
        }
      })
      .addCase(deleteProductSpecAsync.rejected, (state, action) => {
        state.loading.delete = false;
        state.error.delete =
          action.error.message || 'Error al eliminar la ficha técnica';
      });
  },
});

export const {
  clearSelectedProductSpec,
  clearError,
  clearAllErrors,
  updateProductSpecInList,
  removeProductSpecFromList,
} = productSpecsSlice.actions;

export default productSpecsSlice.reducer;
