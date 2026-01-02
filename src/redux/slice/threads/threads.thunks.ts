import { createAsyncThunk } from '@reduxjs/toolkit';
import type {
  QueryThreadDto,
  CreateThreadDto,
  UpdateThreadDto,
  StockMovementDto,
  AdjustStockDto,
  Thread,
} from '../../../modules/threads/types';
import {
  getThreads,
  getThreadById,
  createThread,
  updateThread,
  deleteThread,
  registerStockMovement,
  adjustThreadStock,
} from '../../../utils/api/threads';
import type {
  ThreadResponse,
  ThreadsListResponse,
  AdjustStockResponse,
} from '../../../modules/threads/types';

/**
 * Async thunks para operaciones de Threads
 */

/**
 * Obtener lista de threads con filtros y paginación
 */
export const fetchThreadsAsync = createAsyncThunk<
  ThreadsListResponse['data'],
  QueryThreadDto | undefined,
  { rejectValue: string }
>('threads/fetchThreads', async (queryParams, { rejectWithValue }) => {
  try {
    const response = await getThreads(queryParams);
    return response.data;
  } catch (error: any) {
    const message =
      error.response?.data?.error?.message ||
      error.message ||
      'Error al cargar la lista de hilos';
    return rejectWithValue(message);
  }
});

/**
 * Obtener un thread por ID
 */
export const fetchThreadByIdAsync = createAsyncThunk<
  Thread,
  string,
  { rejectValue: string }
>('threads/fetchThreadById', async (id, { rejectWithValue }) => {
  try {
    const response = await getThreadById(id);
    return response.data;
  } catch (error: any) {
    const message =
      error.response?.data?.error?.message ||
      error.message ||
      'Error al cargar el hilo';
    return rejectWithValue(message);
  }
});

/**
 * Crear un nuevo thread
 */
export const createThreadAsync = createAsyncThunk<
  Thread,
  CreateThreadDto,
  { rejectValue: string }
>('threads/createThread', async (createThreadDto, { rejectWithValue }) => {
  try {
    const response = await createThread(createThreadDto);
    return response.data;
  } catch (error: any) {
    const message =
      error.response?.data?.error?.message ||
      error.message ||
      'Error al crear el hilo';
    return rejectWithValue(message);
  }
});

/**
 * Actualizar un thread existente
 */
export const updateThreadAsync = createAsyncThunk<
  Thread,
  { id: string; updateThreadDto: UpdateThreadDto },
  { rejectValue: string }
>(
  'threads/updateThread',
  async ({ id, updateThreadDto }, { rejectWithValue }) => {
    try {
      const response = await updateThread(id, updateThreadDto);
      return response.data;
    } catch (error: any) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Error al actualizar el hilo';
      return rejectWithValue(message);
    }
  },
);

/**
 * Eliminar un thread
 */
export const deleteThreadAsync = createAsyncThunk<
  void,
  string,
  { rejectValue: string }
>('threads/deleteThread', async (id, { rejectWithValue }) => {
  try {
    await deleteThread(id);
  } catch (error: any) {
    const message =
      error.response?.data?.error?.message ||
      error.message ||
      'Error al eliminar el hilo';
    return rejectWithValue(message);
  }
});

/**
 * Registrar movimiento de stock
 */
export const registerStockMovementAsync = createAsyncThunk<
  Thread,
  { id: string; movementDto: StockMovementDto },
  { rejectValue: string }
>(
  'threads/registerStockMovement',
  async ({ id, movementDto }, { rejectWithValue }) => {
    try {
      const response = await registerStockMovement(id, movementDto);
      return response.data;
    } catch (error: any) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Error al registrar el movimiento de stock';
      return rejectWithValue(message);
    }
  },
);

/**
 * Ajustar stock físico
 */
export const adjustThreadStockAsync = createAsyncThunk<
  AdjustStockResponse['data'],
  { id: string; adjustStockDto: AdjustStockDto },
  { rejectValue: string }
>(
  'threads/adjustThreadStock',
  async ({ id, adjustStockDto }, { rejectWithValue }) => {
    try {
      const response = await adjustThreadStock(id, adjustStockDto);
      return response.data;
    } catch (error: any) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Error al ajustar el stock';
      return rejectWithValue(message);
    }
  },
);
