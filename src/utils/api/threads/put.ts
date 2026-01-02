import { publicAxiosInstance } from '../../axiosInstance';
import type {
  ThreadResponse,
  UpdateThreadDto,
  AdjustStockResponse,
  AdjustStockDto,
} from '../../../modules/threads/types';

/**
 * Servicios API PUT para Threads
 */

/**
 * Actualizar un hilo existente
 * @param id - ID único del hilo (UUID)
 * @param updateThreadDto - Datos del hilo a actualizar
 * @returns Hilo actualizado
 */
export const updateThread = async (
  id: string,
  updateThreadDto: UpdateThreadDto,
): Promise<ThreadResponse> => {
  const response = await publicAxiosInstance.put<ThreadResponse>(
    `/threads/${id}`,
    updateThreadDto,
  );
  return response.data;
};

/**
 * Ajustar/rectificar inventario físico
 * @param id - ID único del hilo (UUID)
 * @param adjustStockDto - Datos del ajuste de stock (stock físico real)
 * @returns Respuesta con el hilo actualizado y cálculos de diferencia
 */
export const adjustThreadStock = async (
  id: string,
  adjustStockDto: AdjustStockDto,
): Promise<AdjustStockResponse> => {
  const response = await publicAxiosInstance.put<AdjustStockResponse>(
    `/threads/${id}/adjust-stock`,
    adjustStockDto,
  );
  return response.data;
};
