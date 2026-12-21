import { deleteService } from "../../../api/services/serviceApi";
import { useAdminStore } from "../../../stores/adminStore";
import { useServicesUIStore } from "../../../stores/uiStores";
import { useToastAction } from "../../../hooks/useToastAction";

/** Selected service + confirm handler for the delete-service modal. */
export function useDeleteService() {
  const getServicesByType = useAdminStore((s) => s.getServicesByType);
  const selectedService = useServicesUIStore((s) => s.selectedService);
  const isOpen = useServicesUIStore((s) => s.deleteServiceOpen);
  const toggle = useServicesUIStore((s) => s.toggleDeleteService);
  const closeModals = useServicesUIStore((s) => s.closeModals);
  const run = useToastAction();

  const onDelete = (e) => {
    e.preventDefault();
    run(() => deleteService(selectedService._id), {
      success: "Service deleted ✓",
      onSuccess: () => {
        closeModals("deleteServiceOpen", "manageServiceOpen");
        getServicesByType();
      },
    });
  };

  return { service: selectedService, isOpen, toggle, onDelete };
}
