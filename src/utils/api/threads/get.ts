import { publicAxiosInstance } from '../../axiosInstance';
import type {
  ThreadsListResponse,
  ThreadResponse,
  QueryThreadDto,
} from '../../../modules/threads/types';

/**
 * Servicios API GET para Threads
 */

/**
 * Listar todos los hilos con filtros y paginación
 * @param queryParams - Parámetros de consulta (filtros, paginación, búsqueda)
 * @returns Lista paginada de hilos
 */
export const getThreads = async (
  queryParams?: QueryThreadDto,
): Promise<ThreadsListResponse> => {
  const response = await publicAxiosInstance.get<ThreadsListResponse>(
    '/threads',
    {
      params: queryParams,
    },
  );
  return response.data;
};

/**
 * Obtener un hilo por ID
 * @param id - ID único del hilo (UUID)
 * @returns Hilo encontrado
 */
export const getThreadById = async (id: string): Promise<ThreadResponse> => {
  const response = await publicAxiosInstance.get<ThreadResponse>(
    `/threads/${id}`,
  );
  return response.data;
};
