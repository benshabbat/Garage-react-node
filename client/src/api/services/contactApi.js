import { createCrudOperations } from "../crudOperations.js";
import { API_URL_CONTACTS } from "../apiEndpoints.js";

const contactOps = createCrudOperations(API_URL_CONTACTS);

/**
 * Contact API operations
 */
export const contactApi = {
  getAll: contactOps.getAll,
  getById: contactOps.getById,
  create: contactOps.create,
  delete: contactOps.delete,
};

// Legacy exports for backwards compatibility
export const getContacts = contactApi.getAll;
export const createContact = contactApi.create;
export const deleteContact = contactApi.delete;
export const getMessagesContact = contactApi.getAll;
