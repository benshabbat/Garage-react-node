import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../../stores/authStore";
import { makeChangeHandler } from "../../../utils/formUtils";

export function useSignupForm() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
  });
  const signup = useAuthStore((s) => s.signup);
  const isLoading = useAuthStore((s) => s.isLoading);
  const isSuccess = useAuthStore((s) => s.isSuccess);
  const isError = useAuthStore((s) => s.isError);
  const message = useAuthStore((s) => s.message);
  const reset = useAuthStore((s) => s.reset);
  const navigate = useNavigate();
  const updateField = makeChangeHandler(setFormData);

  // Reset auth flags on unmount so re-visiting doesn't show stale success screen
  useEffect(() => () => reset(), [reset]);

  const handleChange = (e) => {
    updateField(e);
    if (isError) reset();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await signup(formData);
  };

  const goHome = () => navigate("/");

  return { formData, isLoading, isSuccess, isError, message, handleChange, handleSubmit, goHome };
}
