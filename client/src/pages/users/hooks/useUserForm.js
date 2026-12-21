import { useMemo } from "react";
import { useFormData } from "../../../hooks/useFormData";
import { findDuplicates } from "../utils/userValidation";

const NO_DUPLICATES = { isExistEmail: false, isExistPhone: false, isExistUser: false };

/**
 * User form state plus duplicate detection against the loaded users list.
 * @param {Array} users - List of all users
 * @param {Object|null} initialData - Initial form data (the selected user in edit mode)
 * @param {boolean} isModalOpen - Duplicate checks only run while the modal is open
 * @param {string|null} excludeUserId - User ID to exclude from duplicate checks (edit mode)
 */
export const useUserForm = (
  users,
  initialData = null,
  isModalOpen = false,
  excludeUserId = null
) => {
  const { formData, setFormData } = useFormData(initialData);

  const duplicates = useMemo(
    () =>
      isModalOpen && formData ? findDuplicates(users, formData, excludeUserId) : NO_DUPLICATES,
    [users, formData, isModalOpen, excludeUserId]
  );

  return { formData, setFormData, ...duplicates };
};
