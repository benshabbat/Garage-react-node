import { create } from "zustand";
import { getUserId } from "../api/services/userApi.js";
import { serviceApi } from "../api/services/serviceApi.js";
import { messageApi } from "../api/services/messageApi.js";
import { createLoader } from "./storeUtils.js";

const INITIAL_STATE = {
  user: undefined,
  services: [],
  messages: [],
  isLoading: false,
  isError: false,
  message: "",
};

export const useUserStore = create((set) => {
  const load = createLoader(set);

  return {
    ...INITIAL_STATE,

    getUser: load(getUserId, "user"),
    getServicesByIdCar: load(serviceApi.getByCar, "services"),
    getMessagesByIdUser: load(messageApi.getByUser, "messages"),

    resetUser: () => set(INITIAL_STATE),
  };
});
