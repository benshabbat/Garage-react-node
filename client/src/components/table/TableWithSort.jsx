import PropTypes from "prop-types";
import TableShell from "./TableShell";
import { useTableWithSort } from "./hooks/useTableWithSort";

/**
 * Table whose columns sort on header click. Each body cell needs a `data-label`
 * equal to its header text; an optional `data-sort` gives the raw value to sort by.
 */
const TableWithSort = ({ trTh, trTd }) => {
  const { sortedData, headers, columnCount } = useTableWithSort(trTh, trTd);

  return <TableShell headerRow={<tr>{headers}</tr>} rows={sortedData} columnCount={columnCount} />;
};

TableWithSort.propTypes = {
  trTh: PropTypes.element.isRequired,
  trTd: PropTypes.arrayOf(PropTypes.element),
};

export default TableWithSort;
