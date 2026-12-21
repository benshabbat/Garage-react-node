import Delete from "./Delete";
import { useDeleteMessage } from "../../pages/messages/hooks/useDeleteMessage";

const DeleteMessage = () => {
  const { message, isOpen, toggle, onDelete } = useDeleteMessage();

  return (
    <Delete
      deleteData={message?.title}
      handle={toggle}
      nameData="deleteMessage"
      isOpen={isOpen}
      handleDelete={onDelete}
    />
  );
};

export default DeleteMessage;
