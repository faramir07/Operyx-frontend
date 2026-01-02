import { Supplier } from '../../suppliers/types';

/**
 * Hilo/Material del inventario
 */
export interface Thread {
  id: string;
  code: string;
  type: string;
  brand: string;
  gauge: string;
  color: string;
  weight: number; // En kilogramos (decimal con 3 decimales)
  minStock: number; // Stock mínimo requerido (decimal con 2 decimales)
  price: number; // Precio unitario (decimal con 2 decimales)
  currentStock: number; // Stock actual (decimal con 2 decimales)
  totalValue: number; // Valor total del inventario (currentStock * price) (decimal con 2 decimales)
  description?: string;
  supplierId?: string; // ID del proveedor (opcional)
  supplier?: Supplier; // Proveedor completo (cuando viene en relaciones)
  createdAt: string;
  updatedAt: string;
}

/**
 * Thread con información de alerta de stock
 */
export interface ThreadWithStockAlert extends Thread {
  isBelowMinStock: boolean;
  stockDifference: number; // Diferencia entre currentStock y minStock (negativo si está por debajo)
}
