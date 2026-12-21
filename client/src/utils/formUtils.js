/** Reads a change event into `[name, value]`, using `checked` for checkboxes. */
export const readInputChange = (e) => {
  const { name, value, checked, type } = e.target;
  return [name, type === "checkbox" ? checked : value];
};

/** Builds an onChange handler that merges the changed field into form state. */
export const makeChangeHandler = (setFormData) => (e) => {
  const [name, value] = readInputChange(e);
  setFormData((prev) => ({ ...prev, [name]: value }));
};

/** Copies only `keys` from `obj` (skipping undefined values). */
export const pickFields = (obj, keys) =>
  Object.fromEntries(keys.filter((k) => obj?.[k] !== undefined).map((k) => [k, obj[k]]));
