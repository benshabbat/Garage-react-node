/**
 * Contact filter function for search
 * @param {Object} item - Contact object
 * @param {string} value - Search value
 * @returns {boolean} - True if matches
 */
export const contactFilterFn = (item, value) =>
  [item.firstName, item.lastName, item.email, item.phone, item.message].some((field) =>
    field?.toLowerCase().includes(value.toLowerCase())
  );

/** Row shape for the contact messages CSV export. */
export const contactToCsvRow = (c) => ({
  firstName: c.firstName,
  lastName: c.lastName,
  email: c.email,
  phone: c.phone,
  message: c.message,
});
