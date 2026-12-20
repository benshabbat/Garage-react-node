import Delete from "./Delete";
import { useDeleteUser } from "../../pages/users/hooks/useDeleteUser";

const DeleteUser = () => {
  const { user, isOpen, toggle, onDelete } = useDeleteUser();

  return (
    <Delete
      deleteData={user?.username}
      handle={toggle}
      nameData="deleteUser"
      isOpen={isOpen}
      handleDelete={onDelete}
    />
  );
};

export default DeleteUser;
