import { publicAxiosInstance } from '../../axiosInstance';
import type {
  ThreadResponse,
  CreateThreadDto,
  StockMovementDto,
} from '../../../modules/threads/types';

/**
 * Servicios API POST para Threads
 */

/**
 * Crear un nuevo hilo
 * @param createThreadDto - Datos del hilo a crear
 * @returns Hilo creado
 */
export const createThread = async (
  createThreadDto: CreateThreadDto,
): Promise<ThreadResponse> => {
  const response = await publicAxiosInstance.post<ThreadResponse>(
    '/threads',
    createThreadDto,
  );
  return response.data;
};

/**
 * Registrar movimiento de stock (entrada o salida)
 * @param id - ID único del hilo (UUID)
 * @param movementDto - Datos del movimiento de stock
 * @returns Hilo actualizado con el nuevo stock
 */
export const registerStockMovement = async (
  id: string,
  movementDto: StockMovementDto,
): Promise<ThreadResponse> => {
  const response = await publicAxiosInstance.post<ThreadResponse>(
    `/threads/${id}/movements`,
    movementDto,
  );
  return response.data;
};
