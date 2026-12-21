import useFilteredData from "./useFilteredData";
import { exportToCsv } from "../utils/exportCsv";

/**
 * Search, sort and CSV export for an entity table.
 * @param {Array} data - Rows from the store
 * @param {Function} filterFn - (item, searchValue) => boolean
 * @param {{ toCsvRow?: Function, csvName?: string }} [csv] - Omit to disable export
 */
export function useTableData(data, filterFn, { toCsvRow, csvName } = {}) {
  const filtered = useFilteredData(data, filterFn);

  const handleExport = toCsvRow
    ? () => exportToCsv(filtered.displayData?.map(toCsvRow), csvName)
    : undefined;

  return { ...filtered, handleExport };
}
