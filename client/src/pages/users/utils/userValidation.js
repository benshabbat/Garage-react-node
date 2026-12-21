import { validCar, validPhone, validPass, validEmail, inputType } from "../../../validation/valid";
import { formatPhone } from "../../../utils/formatters";

export const VALIDATION_ERROR = "Please fix the validation errors before submitting.";

/** Fields the edit-user form sends to the API. */
export const USER_EDIT_FIELDS = ["username", "email", "phone"];

/**
 * Check that the user's email and phone are valid (and the password, unless editing)
 * @param {Object} formData - User form data
 * @param {{ requirePassword?: boolean }} [options]
 * @returns {boolean} - True if valid
 */
export const isValidUserName = (formData, { requirePassword = true } = {}) =>
  validPhone(formData?.phone) &&
  validEmail(formData?.email) &&
  (!requirePassword || validPass(formData?.password));

/**
 * Throws when the form has invalid fields or values already used by another user.
 * @param {Object} formData
 * @param {{ isExistEmail: boolean, isExistPhone: boolean, isExistUser: boolean }} duplicates
 * @param {{ requirePassword?: boolean }} [options]
 */
export const assertValidUserForm = (formData, duplicates, options) => {
  const { isExistEmail, isExistPhone, isExistUser } = duplicates;
  if (isExistEmail || isExistPhone || isExistUser || !isValidUserName(formData, options)) {
    throw new Error(VALIDATION_ERROR);
  }
};

/** Throws when the car number plate is invalid. */
export const assertValidCar = (numberPlate) => {
  if (!validCar(numberPlate)) throw new Error(inputType({ name: "numberPlate" }).errorMessage);
};

/**
 * Base duplicate checker across a users list.
 * @param {Array} users
 * @param {string} field - Field name to compare
 * @param {string} value - Value to search for
 * @param {string|null} excludeUserId - Skip this user (edit mode)
 * @param {Function} [transform] - Optional transform applied to value before comparing
 * @returns {boolean}
 */
const checkDuplicate = (users, field, value, excludeUserId = null, transform = (v) => v) => {
  if (!value) return false;
  const normalized = transform(value);
  return users?.some((user) => user[field] === normalized && user._id !== excludeUserId) || false;
};

/**
 * Which of the form's unique fields are already used by another user.
 * @returns {{ isExistEmail: boolean, isExistPhone: boolean, isExistUser: boolean }}
 */
export const findDuplicates = (users, formData, excludeUserId = null) => ({
  isExistEmail: checkDuplicate(users, "email", formData?.email, excludeUserId),
  isExistPhone: checkDuplicate(users, "phone", formData?.phone, excludeUserId, formatPhone),
  isExistUser: checkDuplicate(users, "username", formData?.username, excludeUserId),
});

/**
 * Build the standard user form inputs array.
 * @param {{ isExistEmail: boolean, isExistPhone: boolean, isExistUser: boolean }} validation
 * @param {Object|null} [formData] - When provided, prefills value on each field (edit mode)
 * @param {{ withPassword?: boolean }} [options]
 * @returns {Array} inputs array for ModalForm
 */
export const buildUserFormInputs = (validation, formData = null, { withPassword = true } = {}) => [
  {
    name: "username",
    type: "text",
    errorExist: "Username is exist",
    isExist: validation.isExistUser,
    ...(formData && { value: formData.username ?? "" }),
  },
  {
    name: "email",
    type: "email",
    errorExist: "Email is exist",
    isExist: validation.isExistEmail,
    ...(formData && { value: formData.email ?? "" }),
  },
  {
    name: "phone",
    type: "tel",
    errorExist: "Phone is exist",
    isExist: validation.isExistPhone,
    ...(formData && { value: formData.phone ?? "" }),
  },
  ...(withPassword ? [{ name: "password", type: "password", min: 8 }] : []),
];

/**
 * User filter function for search
 * @param {Object} item - User object
 * @param {string} value - Search value
 * @returns {boolean} - True if matches
 */
export const userFilterFn = (item, value) =>
  item.username?.includes(value) || item.email?.includes(value) || item.phone?.includes(value);

/** Columns of the users table (sortable by key). */
export const USER_TABLE_COLUMNS = [
  { key: "username", label: "User Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone Number" },
];

/** Row shape for the users CSV export. */
export const userToCsvRow = (u) => ({ username: u.username, email: u.email, phone: u.phone });
