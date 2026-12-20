import PropTypes from "prop-types";
import FormToggle from "./FormToggle";
import { useFormInputValidation } from "./hooks/useFormInputValidation";

export default function FormInput({
  input,
  handleChange,
  isFocus,
  index,
  classNameLabel = "form-label",
  isSubmitted, // Track if the form was submitted
  validateOnBlur = false, // New prop to enable validation on blur
}) {
  const { inputRef, showError, errorMessage, handleBlur, title } = useFormInputValidation(input, {
    isSubmitted,
    validateOnBlur,
  });

  if (input.type === "checkbox") {
    return <FormToggle input={input} handleChange={handleChange} />;
  }

  return (
    <label className={classNameLabel}>
      {!input.hidden && (
        <span className={classNameLabel ? "sr-only" : undefined}>
          {input.placeholder || input.name}
        </span>
      )}
      {errorMessage && (
        <span id={`${input.name}-error`} className="error">
          {errorMessage}
        </span>
      )}
      <input
        pattern={input?.pattern}
        type={input?.type}
        name={input?.name}
        value={input?.value}
        min={input?.min}
        hidden={input?.hidden}
        ref={inputRef}
        autoFocus={index === 0 && isFocus}
        placeholder={input.placeholder || input.name}
        title={title}
        onChange={handleChange}
        onBlur={handleBlur}
        aria-invalid={showError}
        aria-describedby={errorMessage ? `${input.name}-error` : undefined}
        required={input.type !== "checkbox"}
        autoComplete="off"
      />
    </label>
  );
}

FormInput.propTypes = {
  input: PropTypes.shape({
    type: PropTypes.string,
    name: PropTypes.string.isRequired,
    value: PropTypes.any,
    pattern: PropTypes.string,
    min: PropTypes.number,
    hidden: PropTypes.bool,
    placeholder: PropTypes.string,
    isError: PropTypes.bool,
    isExist: PropTypes.bool,
    errorExist: PropTypes.string,
  }).isRequired,
  handleChange: PropTypes.func.isRequired,
  isFocus: PropTypes.bool,
  index: PropTypes.number,
  classNameLabel: PropTypes.string,
  isSubmitted: PropTypes.bool, // Add prop type validation
  validateOnBlur: PropTypes.bool, // Add prop type validation for blur validation
};
