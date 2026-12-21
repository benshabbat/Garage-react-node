import { create } from "zustand";
import { getUsers } from "../api/services/userApi.js";
import { getCarsByType } from "../api/services/carApi.js";
import { getServicesByType } from "../api/services/serviceApi.js";
import { getMessagesContact } from "../api/services/contactApi.js";
import { createLoader } from "./storeUtils.js";

const INITIAL_STATE = {
  users: [],
  cars: [],
  services: [],
  messagesContact: [],
  isLoading: false,
  isError: false,
  message: "",
};

export const useAdminStore = create((set) => {
  const load = createLoader(set);

  return {
    ...INITIAL_STATE,

    getUsers: load(getUsers, "users"),
    getCarsByType: load(getCarsByType, "cars"),
    getServicesByType: load(getServicesByType, "services"),
    getMessagesContact: load(getMessagesContact, "messagesContact"),

    resetAdmin: () => set(INITIAL_STATE),
  };
});
