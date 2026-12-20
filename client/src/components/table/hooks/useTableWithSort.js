import { Children, cloneElement, useState, useMemo } from "react";

/** The sortable value of the cell whose data-label matches `key` (data-sort wins over text). */
const cellValue = (row, key) => {
  const cell = Children.toArray(row.props.children).find((c) => c.props?.["data-label"] === key);
  return cell?.props["data-sort"] ?? cell?.props.children;
};

const isNumeric = (v) => v !== "" && v !== null && v !== undefined && !isNaN(Number(v));

/** Numbers compare numerically, everything else as text; empty values sort last. */
const compareValues = (a, b) => {
  const aEmpty = a === null || a === undefined || a === "";
  const bEmpty = b === null || b === undefined || b === "";
  if (aEmpty || bEmpty) return aEmpty - bEmpty;
  if (isNumeric(a) && isNumeric(b)) return Number(a) - Number(b);
  return String(a).localeCompare(String(b));
};

export function useTableWithSort(trTh, trTd) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "ascending" });

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "ascending" ? "descending" : "ascending",
    }));
  };

  const sortedData = useMemo(() => {
    if (!sortConfig.key || !trTd) return trTd;
    const sign = sortConfig.direction === "ascending" ? 1 : -1;
    return [...trTd].sort(
      (a, b) => sign * compareValues(cellValue(a, sortConfig.key), cellValue(b, sortConfig.key))
    );
  }, [sortConfig, trTd]);

  const headerCells = Children.toArray(trTh?.props?.children);

  const headers = headerCells.map((child) => {
    const key = child.props.children;
    return cloneElement(child, {
      onClick: () => handleSort(key),
      style: { cursor: "pointer" },
      className: sortConfig.key === key ? `sorted-${sortConfig.direction}` : "",
      "aria-sort": sortConfig.key === key ? sortConfig.direction : undefined,
    });
  });

  return { sortedData, headers, columnCount: headerCells.length || 1 };
}
