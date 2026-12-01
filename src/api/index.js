// Archivo: src/api/index.js

export { default as apiClient, API_BASE_URL, normalizeApiError, getErrorMessage } from './client';

export * from './auth';
export * from './endpoints/public';
export * from './endpoints/civil';
export * from './endpoints/denunciations';
export * from './endpoints/foundation';
export * from './endpoints/admin';
