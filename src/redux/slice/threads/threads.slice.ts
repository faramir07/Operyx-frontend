import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type {
  Thread,
  QueryThreadDto,
  CreateThreadDto,
  UpdateThreadDto,
  StockMovementDto,
  AdjustStockDto,
} from '../../../modules/threads/types';
import type { ThreadsListResponseData } from '../../../modules/threads/types';
import {
  fetchThreadsAsync,
  fetchThreadByIdAsync,
  createThreadAsync,
  updateThreadAsync,
  deleteThreadAsync,
  registerStockMovementAsync,
  adjustThreadStockAsync,
} from './threads.thunks';

/**
 * Estado inicial del slice de Threads
 */
interface ThreadsState {
  // Lista de threads
  items: Thread[];
  selectedThread: Thread | null;

  // Paginación
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };

  // Filtros aplicados
  filters: QueryThreadDto | null;

  // Estados de carga
  loading: {
    list: boolean;
    detail: boolean;
    create: boolean;
    update: boolean;
    delete: boolean;
    movement: boolean;
    adjustStock: boolean;
  };

  // Errores
  error: {
    list: string | null;
    detail: string | null;
    create: string | null;
    update: string | null;
    delete: string | null;
    movement: string | null;
    adjustStock: string | null;
  };
}

const initialState: ThreadsState = {
  items: [],
  selectedThread: null,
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
    movement: false,
    adjustStock: false,
  },
  error: {
    list: null,
    detail: null,
    create: null,
    update: null,
    delete: null,
    movement: null,
    adjustStock: null,
  },
};

/**
 * Slice de Redux para gestionar el estado de Threads
 */
const threadsSlice = createSlice({
  name: 'threads',
  initialState,
  reducers: {
    /**
     * Limpiar thread seleccionado
     */
    clearSelectedThread: (state) => {
      state.selectedThread = null;
    },

    /**
     * Limpiar errores
     */
    clearError: (state, action: PayloadAction<keyof ThreadsState['error']>) => {
      state.error[action.payload] = null;
    },

    /**
     * Limpiar todos los errores
     */
    clearAllErrors: (state) => {
      Object.keys(state.error).forEach((key) => {
        state.error[key as keyof ThreadsState['error']] = null;
      });
    },

    /**
     * Actualizar thread en la lista (después de update/movement/adjustStock)
     */
    updateThreadInList: (state, action: PayloadAction<Thread>) => {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id,
      );
      if (index !== -1) {
        state.items[index] = action.payload;
      }
      // Si es el thread seleccionado, actualizarlo también
      if (state.selectedThread?.id === action.payload.id) {
        state.selectedThread = action.payload;
      }
    },

    /**
     * Remover thread de la lista
     */
    removeThreadFromList: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      // Si es el thread seleccionado, limpiarlo
      if (state.selectedThread?.id === action.payload) {
        state.selectedThread = null;
      }
    },
  },
  extraReducers: (builder) => {
    // Fetch threads list
    builder
      .addCase(fetchThreadsAsync.pending, (state) => {
        state.loading.list = true;
        state.error.list = null;
      })
      .addCase(fetchThreadsAsync.fulfilled, (state, action) => {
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
      .addCase(fetchThreadsAsync.rejected, (state, action) => {
        state.loading.list = false;
        state.error.list =
          action.error.message || 'Error al cargar la lista de hilos';
      });

    // Fetch thread by ID
    builder
      .addCase(fetchThreadByIdAsync.pending, (state) => {
        state.loading.detail = true;
        state.error.detail = null;
      })
      .addCase(fetchThreadByIdAsync.fulfilled, (state, action) => {
        state.loading.detail = false;
        state.selectedThread = action.payload;
        // Actualizar también en la lista si existe
        const index = state.items.findIndex(
          (item) => item.id === action.payload.id,
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(fetchThreadByIdAsync.rejected, (state, action) => {
        state.loading.detail = false;
        state.error.detail = action.error.message || 'Error al cargar el hilo';
      });

    // Create thread
    builder
      .addCase(createThreadAsync.pending, (state) => {
        state.loading.create = true;
        state.error.create = null;
      })
      .addCase(createThreadAsync.fulfilled, (state, action) => {
        state.loading.create = false;
        state.items.unshift(action.payload); // Agregar al inicio
        state.pagination.total += 1;
      })
      .addCase(createThreadAsync.rejected, (state, action) => {
        state.loading.create = false;
        state.error.create = action.error.message || 'Error al crear el hilo';
      });

    // Update thread
    builder
      .addCase(updateThreadAsync.pending, (state) => {
        state.loading.update = true;
        state.error.update = null;
      })
      .addCase(updateThreadAsync.fulfilled, (state, action) => {
        state.loading.update = false;
        const index = state.items.findIndex(
          (item) => item.id === action.payload.id,
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        if (state.selectedThread?.id === action.payload.id) {
          state.selectedThread = action.payload;
        }
      })
      .addCase(updateThreadAsync.rejected, (state, action) => {
        state.loading.update = false;
        state.error.update =
          action.error.message || 'Error al actualizar el hilo';
      });

    // Delete thread
    builder
      .addCase(deleteThreadAsync.pending, (state) => {
        state.loading.delete = true;
        state.error.delete = null;
      })
      .addCase(deleteThreadAsync.fulfilled, (state, action) => {
        state.loading.delete = false;
        state.items = state.items.filter((item) => item.id !== action.meta.arg);
        state.pagination.total -= 1;
        if (state.selectedThread?.id === action.meta.arg) {
          state.selectedThread = null;
        }
      })
      .addCase(deleteThreadAsync.rejected, (state, action) => {
        state.loading.delete = false;
        state.error.delete =
          action.error.message || 'Error al eliminar el hilo';
      });

    // Register stock movement
    builder
      .addCase(registerStockMovementAsync.pending, (state) => {
        state.loading.movement = true;
        state.error.movement = null;
      })
      .addCase(registerStockMovementAsync.fulfilled, (state, action) => {
        state.loading.movement = false;
        const index = state.items.findIndex(
          (item) => item.id === action.payload.id,
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        if (state.selectedThread?.id === action.payload.id) {
          state.selectedThread = action.payload;
        }
      })
      .addCase(registerStockMovementAsync.rejected, (state, action) => {
        state.loading.movement = false;
        state.error.movement =
          action.error.message || 'Error al registrar el movimiento de stock';
      });

    // Adjust stock
    builder
      .addCase(adjustThreadStockAsync.pending, (state) => {
        state.loading.adjustStock = true;
        state.error.adjustStock = null;
      })
      .addCase(adjustThreadStockAsync.fulfilled, (state, action) => {
        state.loading.adjustStock = false;
        const updatedThread = action.payload.thread;
        const index = state.items.findIndex(
          (item) => item.id === updatedThread.id,
        );
        if (index !== -1) {
          state.items[index] = updatedThread;
        }
        if (state.selectedThread?.id === updatedThread.id) {
          state.selectedThread = updatedThread;
        }
      })
      .addCase(adjustThreadStockAsync.rejected, (state, action) => {
        state.loading.adjustStock = false;
        state.error.adjustStock =
          action.error.message || 'Error al ajustar el stock';
      });
  },
});

export const {
  clearSelectedThread,
  clearError,
  clearAllErrors,
  updateThreadInList,
  removeThreadFromList,
} = threadsSlice.actions;

export default threadsSlice.reducer;
