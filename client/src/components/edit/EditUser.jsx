import { ModalForm } from "../index";
import { useEditUserForm } from "../../pages/users/hooks/useEditUserForm";

const EditUser = () => {
  const { isOpen, toggle, onSubmit, formData, setFormData, inputs } = useEditUserForm();

  return (
    <ModalForm
      isOpen={isOpen}
      onClose={toggle}
      onSubmit={onSubmit}
      setFormData={setFormData}
      formData={formData}
      title="Edit User"
      inputs={inputs}
    />
  );
};

export default EditUser;
