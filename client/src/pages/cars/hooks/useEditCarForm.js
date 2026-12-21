import { updateCar } from "../../../api/services/carApi";
import { useAdminStore } from "../../../stores/adminStore";
import { useCarsUIStore } from "../../../stores/uiStores";
import { useFormData } from "../../../hooks/useFormData";
import { useToastAction } from "../../../hooks/useToastAction";

/** State and submit logic for the "Edit Car" modal (mileage only). */
export function useEditCarForm() {
  const getCarsByType = useAdminStore((s) => s.getCarsByType);
  const selectedCar = useCarsUIStore((s) => s.selectedCar);
  const isOpen = useCarsUIStore((s) => s.editCarOpen);
  const toggle = useCarsUIStore((s) => s.toggleEditCar);
  const run = useToastAction();
  const { formData, setFormData } = useFormData(selectedCar);

  const onSubmit = (e) => {
    e.preventDefault();
    run(() => updateCar(selectedCar._id, { km: formData?.km }), {
      success: "Car updated successfully ✓",
      onSuccess: () => {
        toggle();
        getCarsByType();
      },
    });
  };

  return { isOpen, toggle, onSubmit, formData, setFormData, minKm: selectedCar?.km };
}
