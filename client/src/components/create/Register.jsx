import { ModalForm } from "..";
import { useRegisterForm } from "../../pages/users/hooks/useRegisterForm";

const Register = () => {
  const { isOpen, toggle, onSubmit, setFormData, inputs } = useRegisterForm();

  return (
    <ModalForm
      isOpen={isOpen}
      onClose={toggle}
      onSubmit={onSubmit}
      setFormData={setFormData}
      title="Create User"
      inputs={inputs}
    />
  );
};

export default Register;
