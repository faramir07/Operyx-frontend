/**
 * Tipo de movimiento de stock para hilos
 *
 * - ENTRY: Entrada de stock (compra, ajuste positivo, etc.)
 * - EXIT: Salida de stock (venta, uso en producción, ajuste negativo, etc.)
 */
export enum MovementType {
  ENTRY = 'entry',
  EXIT = 'exit',
}
