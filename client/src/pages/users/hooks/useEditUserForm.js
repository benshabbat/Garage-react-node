import { updateUser } from "../../../api/services/userApi";
import { useAdminStore } from "../../../stores/adminStore";
import { useUsersUIStore } from "../../../stores/uiStores";
import { useToastAction } from "../../../hooks/useToastAction";
import { pickFields } from "../../../utils/formUtils";
import { useUserForm } from "./useUserForm";
import {
  assertValidUserForm,
  buildUserFormInputs,
  USER_EDIT_FIELDS,
} from "../utils/userValidation";

/**
 * State and submit logic for the "Edit User" modal.
 * Passwords are not edited here: the API requires the user's current password to change one.
 */
export function useEditUserForm() {
  const users = useAdminStore((s) => s.users);
  const getUsers = useAdminStore((s) => s.getUsers);
  const selectedUser = useUsersUIStore((s) => s.selectedUser);
  const isOpen = useUsersUIStore((s) => s.editUserOpen);
  const toggle = useUsersUIStore((s) => s.toggleEditUser);
  const run = useToastAction();
  const form = useUserForm(users, selectedUser, isOpen, selectedUser?._id);

  const onSubmit = (e) => {
    e.preventDefault();
    run(
      () => {
        assertValidUserForm(form.formData, form, { requirePassword: false });
        return updateUser(selectedUser._id, pickFields(form.formData, USER_EDIT_FIELDS));
      },
      {
        success: "User updated successfully ✓",
        onSuccess: () => {
          toggle();
          getUsers();
        },
      }
    );
  };

  return {
    isOpen,
    toggle,
    onSubmit,
    formData: form.formData,
    setFormData: form.setFormData,
    inputs: buildUserFormInputs(form, form.formData, { withPassword: false }),
  };
}
