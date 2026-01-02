import { publicAxiosInstance } from '../../axiosInstance';

/**
 * Servicios API DELETE para Threads
 */

/**
 * Eliminar un hilo
 * @param id - ID único del hilo (UUID)
 * @returns Promise que se resuelve cuando el hilo es eliminado (204 No Content)
 */
export const deleteThread = async (id: string): Promise<void> => {
  await publicAxiosInstance.delete(`/threads/${id}`);
};
