import { useState } from "react";
import { createCar } from "../../../api/services/carApi";
import { useUsersUIStore } from "../../../stores/uiStores";
import { useToastAction } from "../../../hooks/useToastAction";
import { assertValidCar } from "../utils/userValidation";

/** State and submit logic for the "Create Car" modal (adds a car to the selected user). */
export function useCreateCarForm() {
  const selectedUser = useUsersUIStore((s) => s.selectedUser);
  const isOpen = useUsersUIStore((s) => s.createCarOpen);
  const toggle = useUsersUIStore((s) => s.toggleCreateCar);
  const run = useToastAction();
  const [formData, setFormData] = useState(null);

  const onSubmit = (e) => {
    e.preventDefault();
    run(
      () => {
        assertValidCar(formData?.numberPlate);
        return createCar(selectedUser._id, formData);
      },
      {
        success: "Car created successfully ✓",
        onSuccess: () => {
          toggle();
          setFormData(null);
        },
      }
    );
  };

  return { isOpen, toggle, onSubmit, setFormData };
}
