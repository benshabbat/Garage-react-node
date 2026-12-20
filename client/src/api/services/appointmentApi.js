import axios from "../../axiosConfig.js";
import { createCrudOperations } from "../crudOperations.js";
import { API_URL_APPOINTMENTS } from "../apiEndpoints.js";

const appointmentOps = createCrudOperations(API_URL_APPOINTMENTS);

/**
 * Appointment API operations
 */
export const appointmentApi = {
  ...appointmentOps,

  // Status changes go through the dedicated endpoint, which also emails the client
  updateStatus: async (id, status) => {
    const response = await axios.patch(`${API_URL_APPOINTMENTS}/${id}/status`, { status });
    return response.data;
  },
};
