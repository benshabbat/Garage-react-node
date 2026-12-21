import PropTypes from "prop-types";
import DashboardSection from "./DashboardSection";

/**
 * A dashboard section holding a table, or an empty-state message when there are no rows.
 * Each column: { header, render: (row) => node, className? }
 */
const DashboardTable = ({ title, rows, columns, emptyText }) => (
  <DashboardSection title={title} isEmpty={!rows?.length} emptyText={emptyText}>
    <div className="table-container">
      <table className="dashboard-table">
        <thead>
          <tr>
            {columns.map(({ header }) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows?.map((row) => (
            <tr key={row._id}>
              {columns.map(({ header, render, className }) => (
                <td key={header} className={className}>
                  {render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </DashboardSection>
);

DashboardTable.propTypes = {
  title: PropTypes.string.isRequired,
  rows: PropTypes.array,
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      header: PropTypes.string.isRequired,
      render: PropTypes.func.isRequired,
      className: PropTypes.string,
    })
  ).isRequired,
  emptyText: PropTypes.string.isRequired,
};

export default DashboardTable;
