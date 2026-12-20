import { updateService } from "../../../api/services/serviceApi";
import { useAdminStore } from "../../../stores/adminStore";
import { useServicesUIStore } from "../../../stores/uiStores";
import { useFormData } from "../../../hooks/useFormData";
import { useToastAction } from "../../../hooks/useToastAction";
import { pickFields } from "../../../utils/formUtils";
import { SERVICE_EDIT_FIELDS } from "../utils/serviceValidation";

/**
 * Form state and submit logic shared by the service edit modals (full edit, status, paid).
 * @param {Function} onClose - Closes the modal that uses the form
 */
export function useEditServiceForm(onClose) {
  const getServicesByType = useAdminStore((s) => s.getServicesByType);
  const selectedService = useServicesUIStore((s) => s.selectedService);
  const run = useToastAction();
  const { formData, setFormData } = useFormData(selectedService);

  const onSubmit = (e) => {
    e.preventDefault();
    run(() => updateService(selectedService._id, pickFields(formData, SERVICE_EDIT_FIELDS)), {
      success: "Service updated successfully ✓",
      onSuccess: () => {
        onClose();
        getServicesByType();
      },
    });
  };

  return { onSubmit, formData, setFormData };
}
