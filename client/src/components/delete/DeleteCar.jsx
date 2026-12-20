import Delete from "./Delete";
import { useDeleteCar } from "../../pages/cars/hooks/useDeleteCar";

const DeleteCar = () => {
  const { car, isOpen, toggle, onDelete } = useDeleteCar();

  return (
    <Delete
      deleteData={car?.numberPlate}
      handle={toggle}
      nameData="deleteCar"
      isOpen={isOpen}
      handleDelete={onDelete}
    />
  );
};

export default DeleteCar;
