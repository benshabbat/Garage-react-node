import { Form, OpenModal } from "..";
import { useLoginForm } from "../header/hooks/useLoginForm";

const LOGIN_INPUTS = [
  { name: "username", type: "text" },
  { name: "password", type: "password" },
];

const Login = () => {
  const { isOpen, close, isLoading, setFormData, onSubmit } = useLoginForm();

  return (
    <OpenModal
      comp={
        <Form
          setData={setFormData}
          title="Login"
          inputs={LOGIN_INPUTS}
          handleClick={close}
          onSubmit={onSubmit}
          isLoading={isLoading}
        />
      }
      isOpen={isOpen}
      onClose={close}
      dialogTitle="Login"
    />
  );
};

export default Login;
