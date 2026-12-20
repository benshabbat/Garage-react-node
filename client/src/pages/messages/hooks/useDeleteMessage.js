import { deleteMessage } from "../../../api/services/messageApi";
import { useMessagesUIStore } from "../../../stores/uiStores";
import { useUserStore } from "../../../stores/userStore";
import { useToastAction } from "../../../hooks/useToastAction";

/** Selected message + confirm handler for the delete-message modal. */
export function useDeleteMessage() {
  const user = useUserStore((s) => s.user);
  const getMessagesByIdUser = useUserStore((s) => s.getMessagesByIdUser);
  const selectedMsg = useMessagesUIStore((s) => s.selectedMsg);
  const isOpen = useMessagesUIStore((s) => s.deleteMsgOpen);
  const toggle = useMessagesUIStore((s) => s.toggleDeleteMsg);
  const run = useToastAction();

  const onDelete = (e) => {
    e.preventDefault();
    run(() => deleteMessage(selectedMsg._id), {
      success: "Message deleted ✓",
      onSuccess: () => {
        toggle();
        getMessagesByIdUser(user._id);
      },
    });
  };

  return { message: selectedMsg, isOpen, toggle, onDelete };
}
