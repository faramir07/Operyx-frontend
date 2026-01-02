import { createAsyncThunk } from '@reduxjs/toolkit';
import type {
  QueryProductSpecDto,
  CreateProductSpecDto,
  UpdateProductSpecDto,
  ProductSpec,
} from '../../../modules/product-specs/types';
import {
  getProductSpecs,
  getProductSpecById,
  createProductSpec,
  updateProductSpec,
  deleteProductSpec,
} from '../../../utils/api/product-specs';
import type {
  ProductSpecResponse,
  ProductSpecsListResponse,
} from '../../../modules/product-specs/types';

/**
 * Async thunks para operaciones de Product Specs
 */

/**
 * Obtener lista de fichas técnicas con filtros y paginación
 */
export const fetchProductSpecsAsync = createAsyncThunk<
  ProductSpecsListResponse['data'],
  QueryProductSpecDto | undefined,
  { rejectValue: string }
>(
  'productSpecs/fetchProductSpecs',
  async (queryParams, { rejectWithValue }) => {
    try {
      const response = await getProductSpecs(queryParams);
      return response.data;
    } catch (error: any) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Error al cargar la lista de fichas técnicas';
      return rejectWithValue(message);
    }
  },
);

/**
 * Obtener una ficha técnica por ID
 */
export const fetchProductSpecByIdAsync = createAsyncThunk<
  ProductSpec,
  string,
  { rejectValue: string }
>('productSpecs/fetchProductSpecById', async (id, { rejectWithValue }) => {
  try {
    const response = await getProductSpecById(id);
    return response.data;
  } catch (error: any) {
    const message =
      error.response?.data?.error?.message ||
      error.message ||
      'Error al cargar la ficha técnica';
    return rejectWithValue(message);
  }
});

/**
 * Crear una nueva ficha técnica
 */
export const createProductSpecAsync = createAsyncThunk<
  ProductSpec,
  CreateProductSpecDto,
  { rejectValue: string }
>(
  'productSpecs/createProductSpec',
  async (createProductSpecDto, { rejectWithValue }) => {
    try {
      const response = await createProductSpec(createProductSpecDto);
      return response.data;
    } catch (error: any) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Error al crear la ficha técnica';
      return rejectWithValue(message);
    }
  },
);

/**
 * Actualizar una ficha técnica existente
 */
export const updateProductSpecAsync = createAsyncThunk<
  ProductSpec,
  { id: string; updateProductSpecDto: UpdateProductSpecDto },
  { rejectValue: string }
>(
  'productSpecs/updateProductSpec',
  async ({ id, updateProductSpecDto }, { rejectWithValue }) => {
    try {
      const response = await updateProductSpec(id, updateProductSpecDto);
      return response.data;
    } catch (error: any) {
      const message =
        error.response?.data?.error?.message ||
        error.message ||
        'Error al actualizar la ficha técnica';
      return rejectWithValue(message);
    }
  },
);

/**
 * Eliminar una ficha técnica
 */
export const deleteProductSpecAsync = createAsyncThunk<
  void,
  string,
  { rejectValue: string }
>('productSpecs/deleteProductSpec', async (id, { rejectWithValue }) => {
  try {
    await deleteProductSpec(id);
  } catch (error: any) {
    const message =
      error.response?.data?.error?.message ||
      error.message ||
      'Error al eliminar la ficha técnica';
    return rejectWithValue(message);
  }
});
