import { useState } from "react";
import { createContact } from "../../../../api/services/contactApi";
import { makeChangeHandler } from "../../../../utils/formUtils";

export function useContactForm() {
  const [formData, setFormData] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleChange = makeChangeHandler(setFormData);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitError(null);
    try {
      await createContact(formData);
      setIsSubmitted(true);
      setFormData({});
      form.reset();
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    }
  };

  return { isSubmitted, setIsSubmitted, submitError, handleChange, onSubmit };
}
