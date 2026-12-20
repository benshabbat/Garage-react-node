import { useEffect } from "react";
import { useUserStore } from "../../../stores/userStore";
import { useAdminStore } from "../../../stores/adminStore";
import { useMessagesUIStore } from "../../../stores/uiStores";
import { useTableData } from "../../../hooks/useTableData";
import { messageFilterFn, messageToCsvRow } from "../utils/messageValidation";
import { handleMessageAction } from "../utils/messageHandlerUtils";

export function useMessagesTable() {
  const messages = useUserStore((s) => s.messages);
  const user = useUserStore((s) => s.user);
  const getMessagesByIdUser = useUserStore((s) => s.getMessagesByIdUser);
  const getUsers = useAdminStore((s) => s.getUsers);
  const toggleCreateMsg = useMessagesUIStore((s) => s.toggleCreateMsg);
  const toggleDeleteMsg = useMessagesUIStore((s) => s.toggleDeleteMsg);
  const setSelectedMsg = useMessagesUIStore((s) => s.setSelectedMsg);

  const {
    displayData: displayMessages,
    handleSearch,
    handleExport,
  } = useTableData(messages, messageFilterFn, { toCsvRow: messageToCsvRow, csvName: "messages" });

  const userId = user?._id;
  const isAdmin = Boolean(user?.isAdmin);

  useEffect(() => {
    if (userId) getMessagesByIdUser(userId);
    // The recipient list is only needed (and only allowed) for admins
    if (isAdmin) getUsers();
  }, [userId, isAdmin, getMessagesByIdUser, getUsers]);

  const handleMsgAction = (e) =>
    handleMessageAction(e, messages, setSelectedMsg, { toggleCreateMsg, toggleDeleteMsg });

  return { displayMessages, handleSearch, handleMsgAction, toggleCreateMsg, isAdmin, handleExport };
}
