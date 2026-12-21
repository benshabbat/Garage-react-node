import { useEffect } from "react";
import { useAdminStore } from "../../../stores/adminStore";
import { useUsersUIStore } from "../../../stores/uiStores";
import { useUserAdminHandlers } from "./useUserAdminHandlers";
import { useTableData } from "../../../hooks/useTableData";
import { userFilterFn, userToCsvRow } from "../utils/userValidation";

export function useUsersTableData() {
  const users = useAdminStore((s) => s.users);
  const getUsers = useAdminStore((s) => s.getUsers);
  const toggleCreateUser = useUsersUIStore((s) => s.toggleCreateUser);
  const { handleUser } = useUserAdminHandlers();

  const {
    displayData: displayUsers,
    handleSearch,
    toggleSort,
    sortConfig,
    handleExport,
  } = useTableData(users, userFilterFn, { toCsvRow: userToCsvRow, csvName: "users" });

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  return {
    displayUsers,
    handleSearch,
    handleUser,
    handleSortHeader: toggleSort,
    sortConfig,
    toggleCreateUser,
    handleExport,
  };
}
