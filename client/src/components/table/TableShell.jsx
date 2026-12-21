import "./table.css";
import PropTypes from "prop-types";

/** Shared markup for Table and TableWithSort: header row, body rows and the empty state. */
const TableShell = ({ headerRow, rows, columnCount }) => (
  <section className="table__body">
    <table>
      <thead>{headerRow}</thead>
      <tbody>
        {rows && rows.length > 0 ? (
          rows
        ) : (
          <tr>
            <td className="no-data-message" colSpan={columnCount || 1}>
              No Data Right now
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </section>
);

TableShell.propTypes = {
  headerRow: PropTypes.element.isRequired,
  rows: PropTypes.arrayOf(PropTypes.element),
  columnCount: PropTypes.number,
};

export default TableShell;
