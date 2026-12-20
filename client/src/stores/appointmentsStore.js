import { create } from "zustand";
import { appointmentApi } from "../api/services/appointmentApi.js";
import { createLoader } from "./storeUtils.js";

const INITIAL_STATE = { appointments: [], isLoading: false, isError: false, message: "" };

const replaceById = (list, item) => list.map((a) => (a._id === item._id ? item : a));

export const useAppointmentsStore = create((set) => ({
  ...INITIAL_STATE,

  fetchAppointments: createLoader(set)(appointmentApi.getAll, "appointments"),

  // Mutations throw on failure so the caller can report the error without
  // switching the whole list into its error state.
  createAppointment: async (appointmentData) => {
    const data = await appointmentApi.create(appointmentData);
    set((s) => ({ appointments: [...s.appointments, data] }));
    return data;
  },

  updateAppointmentStatus: async (id, status) => {
    const data = await appointmentApi.updateStatus(id, status);
    set((s) => ({ appointments: replaceById(s.appointments, data) }));
    return data;
  },

  deleteAppointment: async (id) => {
    await appointmentApi.delete(id);
    set((s) => ({ appointments: s.appointments.filter((a) => a._id !== id) }));
  },

  resetAppointments: () => set(INITIAL_STATE),
}));
