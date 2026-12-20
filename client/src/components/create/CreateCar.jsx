import { ModalForm } from "..";
import { useCreateCarForm } from "../../pages/users/hooks/useCreateCarForm";

const CAR_INPUTS = [
  { name: "numberPlate", type: "text" },
  { name: "km", type: "number", min: 0 },
  { name: "brand", type: "text" },
];

const CreateCar = () => {
  const { isOpen, toggle, onSubmit, setFormData } = useCreateCarForm();

  return (
    <ModalForm
      isOpen={isOpen}
      onClose={toggle}
      onSubmit={onSubmit}
      setFormData={setFormData}
      title="Create Car"
      inputs={CAR_INPUTS}
    />
  );
};

export default CreateCar;
