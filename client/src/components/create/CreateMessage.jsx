import { ModalForm } from "..";
import { useCreateMessageForm } from "../../pages/messages/hooks/useCreateMessageForm";

const MESSAGE_INPUTS = [
  { name: "title", type: "text" },
  { name: "description", type: "textarea" },
];

const CreateMessage = () => {
  const { isOpen, toggle, onSubmit, formData, setFormData, options } = useCreateMessageForm();

  return (
    <ModalForm
      isOpen={isOpen}
      onClose={toggle}
      onSubmit={onSubmit}
      setFormData={setFormData}
      formData={formData}
      title="Create Message"
      inputs={MESSAGE_INPUTS}
      options={options}
      nameSelect="to"
    />
  );
};

export default CreateMessage;
