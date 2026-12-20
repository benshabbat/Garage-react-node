/** The server's error message (axios), falling back to the error's own message. */
export const extractErrorMessage = (err) =>
  err?.response?.data?.message ?? err?.message ?? String(err);

/**
 * Shared prefix for every table action handler:
 * prevents default, reads the button's name + value,
 * finds the matching item, and sets it as selected.
 * Returns the button name so the caller can switch on it.
 *
 * @param {Event}    e          - Click event
 * @param {Array}    items      - Full list of entities
 * @param {Function} setSelected - State setter for the selected entity
 * @returns {string} The button's name attribute
 */
export const resolveActionTarget = (e, items, setSelected) => {
  e.preventDefault();
  const { name, value } = e.target;
  setSelected(items.find((item) => item._id === value));
  return name;
};

/**
 * Builds a table action handler: selects the clicked row's item, then calls the toggle
 * mapped to the button's name (or `defaultKey` when the name is not in the map).
 * @param {Object<string, string>} actionMap - button name → toggle key
 * @param {string} [defaultKey]
 */
export const createActionHandler = (actionMap, defaultKey) => (e, items, setSelected, toggles) => {
  const name = resolveActionTarget(e, items, setSelected);
  const fn = actionMap[name] ? toggles[actionMap[name]] : toggles[defaultKey];
  fn?.();
};
