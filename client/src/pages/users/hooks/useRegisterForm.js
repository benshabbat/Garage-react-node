import { createUser } from "../../../api/services/userApi";
import { useAdminStore } from "../../../stores/adminStore";
import { useUsersUIStore } from "../../../stores/uiStores";
import { useToastAction } from "../../../hooks/useToastAction";
import { useUserForm } from "./useUserForm";
import { assertValidUserForm, buildUserFormInputs } from "../utils/userValidation";

/** State and submit logic for the "Create User" modal. */
export function useRegisterForm() {
  const users = useAdminStore((s) => s.users);
  const getUsers = useAdminStore((s) => s.getUsers);
  const isOpen = useUsersUIStore((s) => s.createUserOpen);
  const toggle = useUsersUIStore((s) => s.toggleCreateUser);
  const run = useToastAction();
  const form = useUserForm(users, null, isOpen);

  const onSubmit = (e) => {
    e.preventDefault();
    run(
      () => {
        assertValidUserForm(form.formData, form);
        return createUser(form.formData);
      },
      {
        success: "User created successfully ✓",
        onSuccess: () => {
          toggle();
          form.setFormData(null);
          getUsers();
        },
      }
    );
  };

  return {
    isOpen,
    toggle,
    onSubmit,
    setFormData: form.setFormData,
    inputs: buildUserFormInputs(form),
  };
}
