export const BASE_URL = process.env.BASE_URL || '';
export const BASE_API_URL = `${typeof window === 'undefined' ? BASE_URL : ''}/api/v1`;
