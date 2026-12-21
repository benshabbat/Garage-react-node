import axios from "../../axiosConfig.js";
import { createCrudOperations } from "../crudOperations.js";
import { API_URL_SERVICE } from "../apiEndpoints.js";

const serviceOps = createCrudOperations(API_URL_SERVICE);

/**
 * Service API operations
 */
export const serviceApi = {
  getAll: serviceOps.getAll,
  getById: serviceOps.getById,

  // Create new service for car
  create: async (carId, data) => {
    const response = await axios.post(`${API_URL_SERVICE}/${carId}`, data);
    return response.data;
  },

  update: serviceOps.update,
  delete: serviceOps.delete,

  // Get services with populated car data
  getWithCar: () => serviceOps.getList("populate", { populate: "car" }),

  // Get the services of a single car
  getByCar: (carId) => serviceOps.getList(`car/${carId}`),
};

// Legacy exports for backwards compatibility
export const getServices = serviceApi.getAll;
export const createService = serviceApi.create;
export const updateService = serviceApi.update;
export const deleteService = serviceApi.delete;
export const getServicesByType = serviceApi.getWithCar;
