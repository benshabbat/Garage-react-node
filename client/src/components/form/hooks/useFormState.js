import { useState } from "react";
import { makeChangeHandler } from "../../../utils/formUtils";

export function useFormState(setData, onSubmit) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = makeChangeHandler(setData);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    onSubmit(e);
  };

  return { isSubmitted, handleChange, handleFormSubmit };
}
