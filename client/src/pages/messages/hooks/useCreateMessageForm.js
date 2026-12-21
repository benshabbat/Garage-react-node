import { useState } from "react";
import { createMessage, createMessageToAdmin } from "../../../api/services/messageApi";
import { useMessagesUIStore } from "../../../stores/uiStores";
import { useUserStore } from "../../../stores/userStore";
import { useAdminStore } from "../../../stores/adminStore";
import { useToastAction } from "../../../hooks/useToastAction";
import { usersToOptions } from "../utils/messageValidation";

/**
 * State and submit logic for the "Create Message" modal.
 * Admins pick a recipient; regular users always write to the admin.
 */
export function useCreateMessageForm() {
  const user = useUserStore((s) => s.user);
  const getMessagesByIdUser = useUserStore((s) => s.getMessagesByIdUser);
  const users = useAdminStore((s) => s.users);
  const isOpen = useMessagesUIStore((s) => s.createMsgOpen);
  const toggle = useMessagesUIStore((s) => s.toggleCreateMsg);
  const run = useToastAction();
  const [formData, setFormData] = useState({});

  const isAdmin = Boolean(user?.isAdmin);

  const onSubmit = (e) => {
    e.preventDefault();
    run(
      () => {
        if (isAdmin && !formData.to) throw new Error("Please select a recipient.");
        return isAdmin ? createMessage(formData, formData.to) : createMessageToAdmin(formData);
      },
      {
        success: "Message sent ✓",
        onSuccess: () => {
          toggle();
          setFormData({});
          getMessagesByIdUser(user._id);
        },
      }
    );
  };

  return {
    isOpen,
    toggle,
    onSubmit,
    formData,
    setFormData,
    options: isAdmin ? usersToOptions(users) : undefined,
  };
}
