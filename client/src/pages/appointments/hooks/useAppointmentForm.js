import { useState } from "react";
import { makeChangeHandler } from "../../../utils/formUtils";

const INITIAL_FORM = {
  user: "",
  clientName: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  notes: "",
};

/**
 * Custom hook for managing appointment form state
 * @param {Array} users - List of all users for auto-fill
 * @returns {Object} Form state and handlers
 */
export const useAppointmentForm = (users) => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const updateField = makeChangeHandler(setFormData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const selectedUser = name === "user" && value && users?.find((u) => u._id === value);

    // Auto-fill details when a linked user is selected
    if (selectedUser) {
      setFormData((prev) => ({
        ...prev,
        user: value,
        clientName: selectedUser.username || prev.clientName,
        email: selectedUser.email || prev.email,
        phone: selectedUser.phone || prev.phone,
      }));
      return;
    }

    updateField(e);
  };

  const resetForm = () => setFormData(INITIAL_FORM);

  // Only include the user field if a user is selected
  const prepareSubmitData = () => {
    const { user, ...rest } = formData;
    return user ? { ...rest, user } : rest;
  };

  return { formData, handleChange, resetForm, prepareSubmitData };
};
