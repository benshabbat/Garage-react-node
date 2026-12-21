import Delete from "./Delete";
import { useDeleteService } from "../../pages/servicesAdmin/hooks/useDeleteService";

const DeleteService = () => {
  const { service, isOpen, toggle, onDelete } = useDeleteService();

  return (
    <Delete
      deleteData={service?.title}
      handle={toggle}
      nameData="deleteService"
      isOpen={isOpen}
      handleDelete={onDelete}
    />
  );
};

export default DeleteService;
