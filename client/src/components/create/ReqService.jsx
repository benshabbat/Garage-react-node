import { ModalForm } from "..";
import { useReqServiceForm } from "../../pages/account/hooks/useReqServiceForm";

const ReqService = () => {
  const { isOpen, toggle, onSubmit, setFormData, plate } = useReqServiceForm();

  return (
    <ModalForm
      isOpen={isOpen}
      onClose={toggle}
      onSubmit={onSubmit}
      setFormData={setFormData}
      title="Request Service"
      inputs={[
        { name: "title", type: "text", value: plate },
        { name: "description", type: "text" },
      ]}
    />
  );
};

export default ReqService;
