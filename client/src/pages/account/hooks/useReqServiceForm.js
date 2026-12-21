import { useState } from "react";
import { createReqService } from "../../../api/services/messageApi";
import { useAccountUIStore } from "../../../stores/uiStores";
import { useToastAction } from "../../../hooks/useToastAction";

/** State and submit logic for the "Request Service" modal (sends a message to the admin). */
export function useReqServiceForm() {
  const selectedCar = useAccountUIStore((s) => s.selectedCar);
  const isOpen = useAccountUIStore((s) => s.reqServiceOpen);
  const toggle = useAccountUIStore((s) => s.toggleReqService);
  const run = useToastAction();
  const [formData, setFormData] = useState(null);

  const plate = selectedCar?.numberPlate?.toString() ?? "";

  const onSubmit = (e) => {
    e.preventDefault();
    run(() => createReqService({ ...formData, title: plate }), {
      success: "Service request sent ✓",
      onSuccess: () => {
        toggle();
        setFormData(null);
      },
    });
  };

  return { isOpen, toggle, onSubmit, setFormData, plate };
}
