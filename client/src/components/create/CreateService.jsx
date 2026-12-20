import { ModalForm } from "..";
import { useCreateServiceForm } from "../../pages/cars/hooks/useCreateServiceForm";
import { serviceStatusOptions } from "../../utils/serviceConstants";

const CreateService = () => {
  const { isOpen, toggle, onSubmit, formData, setFormData } = useCreateServiceForm();

  return (
    <ModalForm
      isOpen={isOpen}
      onClose={toggle}
      onSubmit={onSubmit}
      setFormData={setFormData}
      formData={formData}
      title="Create Service"
      inputs={[
        { name: "title", type: "text" },
        { name: "description", type: "text" },
        { name: "price", type: "number", min: 0 },
        { name: "paid", type: "checkbox", checked: formData?.paid },
      ]}
      options={serviceStatusOptions}
      nameSelect="status"
    />
  );
};

export default CreateService;
