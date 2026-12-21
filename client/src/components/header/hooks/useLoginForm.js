import { useState } from "react";
import { useAuthStore } from "../../../stores/authStore";
import { useHeaderUIStore } from "../../../stores/uiStores";

/** Login modal state: credentials, submit, and closing the modal after a successful login. */
export const useLoginForm = () => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const login = useAuthStore((s) => s.login);
  const isLoading = useAuthStore((s) => s.isLoading);
  const isOpen = useHeaderUIStore((s) => s.loginOpen);
  const close = useHeaderUIStore((s) => s.toggleLogin);

  const onSubmit = async (e) => {
    e.preventDefault();
    await login(formData);
    const { isError } = useAuthStore.getState();
    if (!isError) close();
  };

  return { isOpen, close, isLoading, setFormData, onSubmit };
};
