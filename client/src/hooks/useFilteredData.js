import { useState, useMemo, useCallback } from "react";

const compareBy = (key, direction) => (a, b) => {
  if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
  if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
  return 0;
};

/**
 * Search + sort over a data array. Results are derived from `data` on every render,
 * so refetched or updated rows show up while a search is active.
 * @param {Array} data - The original data array
 * @param {Function} filterFn - (item, searchValue) => boolean
 * @returns {{ displayData: Array, handleSearch: Function, handleSort: Function, toggleSort: Function, sortConfig: Object }}
 */
const useFilteredData = (data, filterFn) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const displayData = useMemo(() => {
    if (!Array.isArray(data)) return data;
    const filtered = searchTerm ? data.filter((item) => filterFn(item, searchTerm)) : data;
    return sortConfig.key
      ? [...filtered].sort(compareBy(sortConfig.key, sortConfig.direction))
      : filtered;
  }, [data, filterFn, searchTerm, sortConfig]);

  const handleSearch = useCallback((e) => setSearchTerm(e.target.value), []);

  const handleSort = useCallback((key, direction = "asc") => setSortConfig({ key, direction }), []);

  // Clicking the same column again flips the direction
  const toggleSort = useCallback(
    (key) =>
      setSortConfig((prev) => ({
        key,
        direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
      })),
    []
  );

  return { displayData, handleSearch, handleSort, toggleSort, sortConfig };
};

export default useFilteredData;
