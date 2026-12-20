import { Children } from "react";
import PropTypes from "prop-types";
import TableShell from "./TableShell";

const Table = ({ trTh, trTd }) => (
  <TableShell headerRow={trTh} rows={trTd} columnCount={Children.count(trTh?.props?.children)} />
);

Table.propTypes = {
  trTh: PropTypes.element.isRequired,
  trTd: PropTypes.arrayOf(PropTypes.element),
};

export default Table;
