import axios from "../axiosConfig.js";
import { LIST_LIMIT, unwrapList } from "./listUtils.js";

/**
 * Generic CRUD operations factory
 * Creates standard CRUD methods for a given API endpoint
 * @param {string} baseUrl - Base URL for the resource
 * @returns {Object} CRUD operation functions
 */
export const createCrudOperations = (baseUrl) => ({
  /** Get all items (as an array) */
  getAll: async (params = {}) => {
    const response = await axios.get(baseUrl, { params: { limit: LIST_LIMIT, ...params } });
    return unwrapList(response.data);
  },

  /** Get item by ID */
  getById: async (id) => {
    const response = await axios.get(`${baseUrl}/${id}`);
    return response.data;
  },

  /** Create new item */
  create: async (data) => {
    const response = await axios.post(baseUrl, data);
    return response.data;
  },

  /** Update existing item */
  update: async (id, data) => {
    const response = await axios.put(`${baseUrl}/${id}`, data);
    return response.data;
  },

  /** Delete item */
  delete: async (id) => {
    const response = await axios.delete(`${baseUrl}/${id}`);
    return response.data;
  },

  /** GET a sub-path that returns a list, e.g. getList("user/123") → GET {baseUrl}/user/123 */
  getList: async (path, params = {}) => {
    const response = await axios.get(`${baseUrl}/${path}`, {
      params: { limit: LIST_LIMIT, ...params },
    });
    return unwrapList(response.data);
  },
});
