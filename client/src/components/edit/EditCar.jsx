import { ModalForm } from "../index";
import { useEditCarForm } from "../../pages/cars/hooks/useEditCarForm";

const EditCar = () => {
  const { isOpen, toggle, onSubmit, formData, setFormData, minKm } = useEditCarForm();

  return (
    <ModalForm
      isOpen={isOpen}
      onClose={toggle}
      onSubmit={onSubmit}
      setFormData={setFormData}
      formData={formData}
      title="Edit Car"
      inputs={[{ name: "km", type: "number", value: formData?.km ?? "", min: minKm }]}
    />
  );
};

export default EditCar;
