import { useAdminStore } from "../../../stores/adminStore";
import { useUsersUIStore } from "../../../stores/uiStores";
import { handleUserAction } from "../utils/userHandlerUtils";

/** Click handler for the users table / manage modal buttons (selects the user, opens a modal). */
export const useUserAdminHandlers = () => {
  const users = useAdminStore((s) => s.users);
  const setSelectedUser = useUsersUIStore((s) => s.setSelectedUser);
  const toggleManageUser = useUsersUIStore((s) => s.toggleManageUser);
  const toggleEditUser = useUsersUIStore((s) => s.toggleEditUser);
  const toggleCreateCar = useUsersUIStore((s) => s.toggleCreateCar);
  const toggleDeleteUser = useUsersUIStore((s) => s.toggleDeleteUser);

  const handleUser = (e) =>
    handleUserAction(e, users, setSelectedUser, {
      toggleManageUser,
      toggleEditUser,
      toggleCreateCar,
      toggleDeleteUser,
    });

  return { handleUser };
};
