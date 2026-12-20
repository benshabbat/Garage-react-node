import { useUsersTableData } from "./useUsersTableData";
import { USER_TABLE_COLUMNS as COLUMNS } from "../utils/userValidation";

const ariaSort = (sortConfig, key) =>
  sortConfig.key === key
    ? sortConfig.direction === "asc"
      ? "ascending"
      : "descending"
    : undefined;

export function useUsersTableRows() {
  const {
    displayUsers,
    handleSearch,
    handleUser,
    handleSortHeader,
    sortConfig,
    toggleCreateUser,
    handleExport,
  } = useUsersTableData();

  const trTh = (
    <tr>
      <th>Actions</th>
      {COLUMNS.map(({ key, label }) => (
        <th
          key={key}
          onClick={() => handleSortHeader(key)}
          style={{ cursor: "pointer" }}
          aria-sort={ariaSort(sortConfig, key)}
        >
          {label}
        </th>
      ))}
    </tr>
  );

  const trTd = displayUsers?.map((user) => (
    <tr key={user?._id}>
      <td data-label="Actions">
        <button value={user?._id} onClick={handleUser}>
          Manage
        </button>
      </td>
      {COLUMNS.map(({ key, label }) => (
        <td key={key} data-label={label}>
          {user?.[key]}
        </td>
      ))}
    </tr>
  ));

  return { trTh, trTd, handleSearch, toggleCreateUser, handleExport };
}
