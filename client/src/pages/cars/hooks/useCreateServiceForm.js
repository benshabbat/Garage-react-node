import { useState } from "react";
import { createService } from "../../../api/services/serviceApi";
import { useCarsUIStore } from "../../../stores/uiStores";
import { useToastAction } from "../../../hooks/useToastAction";

/** State and submit logic for the "Create Service" modal (adds a service to the selected car). */
export function useCreateServiceForm() {
  const selectedCar = useCarsUIStore((s) => s.selectedCar);
  const isOpen = useCarsUIStore((s) => s.createServiceOpen);
  const toggle = useCarsUIStore((s) => s.toggleCreateService);
  const run = useToastAction();
  const [formData, setFormData] = useState(null);

  const onSubmit = (e) => {
    e.preventDefault();
    run(() => createService(selectedCar._id, formData), {
      success: "Service created successfully ✓",
      onSuccess: () => {
        toggle();
        setFormData(null);
      },
    });
  };

  return { isOpen, toggle, onSubmit, formData, setFormData };
}
