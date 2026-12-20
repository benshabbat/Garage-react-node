/** Matches the server's MAX_LIMIT, so admin tables receive every row the API allows. */
export const LIST_LIMIT = 500;

/**
 * List endpoints return `{ data, total, page, limit }`; a few older ones return a plain array.
 * Normalizes both shapes to an array.
 */
export const unwrapList = (payload) => (Array.isArray(payload) ? payload : (payload?.data ?? []));
