import { deleteUser } from "../../../api/services/userApi";
import { useAdminStore } from "../../../stores/adminStore";
import { useUsersUIStore } from "../../../stores/uiStores";
import { useToastAction } from "../../../hooks/useToastAction";

/** Selected user + confirm handler for the delete-user modal. */
export function useDeleteUser() {
  const getUsers = useAdminStore((s) => s.getUsers);
  const selectedUser = useUsersUIStore((s) => s.selectedUser);
  const isOpen = useUsersUIStore((s) => s.deleteUserOpen);
  const toggle = useUsersUIStore((s) => s.toggleDeleteUser);
  const closeModals = useUsersUIStore((s) => s.closeModals);
  const run = useToastAction();

  const onDelete = (e) => {
    e.preventDefault();
    run(() => deleteUser(selectedUser._id), {
      success: "User deleted ✓",
      onSuccess: () => {
        closeModals("deleteUserOpen", "manageUserOpen");
        getUsers();
      },
    });
  };

  return { user: selectedUser, isOpen, toggle, onDelete };
}
