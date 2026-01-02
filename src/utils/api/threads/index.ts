/**
 * Exportaciones centralizadas de servicios API para Threads
 * Organizados por método HTTP
 */

// GET
export { getThreads, getThreadById } from './get';

// POST
export { createThread, registerStockMovement } from './post';

// PUT
export { updateThread, adjustThreadStock } from './put';

// DELETE
export { deleteThread } from './delete';
