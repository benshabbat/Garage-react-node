import { useState, useRef, useCallback } from "react";
import { valid, inputType } from "../../../validation/valid";

/** "numberPlate" → "number Plate" */
const humanize = (name) => name.replace(/([A-Z])/g, " $1").trim();

/**
 * Validation state for one FormInput. Errors appear after the form is submitted
 * (or, with `validateOnBlur`, once the field loses focus). A duplicate value
 * (`input.isExist`) always shows its own message.
 */
export function useFormInputValidation(input, { isSubmitted, validateOnBlur }) {
  const [isBlur, setIsBlur] = useState(false);
  const inputRef = useRef();
  const value = inputRef.current?.value;

  const showError =
    ((validateOnBlur && isBlur) || isSubmitted) &&
    Boolean(input.isError || input.isExist || !valid(value, input.name));

  let errorMessage = null;
  if (input.isExist) errorMessage = input.errorExist;
  else if (showError) {
    errorMessage = value ? inputType(input).errorMessage : `${humanize(input.name)} is required`;
  }

  const handleBlur = useCallback(() => {
    if (validateOnBlur) setIsBlur(true);
  }, [validateOnBlur]);

  return { inputRef, showError, errorMessage, handleBlur, title: inputType(input).title };
}
