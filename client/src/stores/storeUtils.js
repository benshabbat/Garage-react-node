/** Shared Zustand error setter — used by all data stores. */
export const setErr = (set, err) =>
  set({ isLoading: false, isError: true, message: err.response?.data?.message ?? err.message });

/**
 * Builds store actions that load data into a key:
 *   const load = createLoader(set);
 *   getUsers: load(userApi.getAll, "users")
 * Sets isLoading while the request runs, stores the result under `key` and records errors.
 */
export const createLoader =
  (set) =>
  (apiFn, key) =>
  async (...args) => {
    set({ isLoading: true });
    try {
      const data = await apiFn(...args);
      set({ [key]: data, isLoading: false, isError: false, message: "" });
      return data;
    } catch (err) {
      setErr(set, err);
    }
  };
