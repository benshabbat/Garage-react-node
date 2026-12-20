import { useEffect } from "react";
import { useAdminStore } from "../../../stores/adminStore";
import { deleteContact } from "../../../api/services/contactApi";
import { useTableData } from "../../../hooks/useTableData";
import { useToastAction } from "../../../hooks/useToastAction";
import { contactFilterFn, contactToCsvRow } from "../utils/contactValidation";

export function useMsgOfContactTable() {
  const messagesContact = useAdminStore((s) => s.messagesContact);
  const getMessagesContact = useAdminStore((s) => s.getMessagesContact);
  const run = useToastAction();

  const {
    displayData: displayContacts,
    handleSearch,
    handleExport,
  } = useTableData(messagesContact, contactFilterFn, {
    toCsvRow: contactToCsvRow,
    csvName: "contacts",
  });

  useEffect(() => {
    getMessagesContact();
  }, [getMessagesContact]);

  const handleContact = (e) => {
    e.preventDefault();
    const { value: id } = e.currentTarget;
    if (!window.confirm("Delete this message? This action cannot be undone.")) return;
    run(() => deleteContact(id), {
      success: "Message deleted ✓",
      onSuccess: getMessagesContact,
    });
  };

  return { displayContacts, handleSearch, handleContact, handleExport };
}
