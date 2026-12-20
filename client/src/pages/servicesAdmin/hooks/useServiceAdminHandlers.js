import { useAdminStore } from "../../../stores/adminStore";
import { useServicesUIStore } from "../../../stores/uiStores";
import { handleServiceAction } from "../utils/serviceHandlerUtils";

/** Click handler for the services table / manage modal buttons (selects the service, opens a modal). */
export const useServiceAdminHandlers = () => {
  const services = useAdminStore((s) => s.services);
  const setSelectedService = useServicesUIStore((s) => s.setSelectedService);
  const toggleManageService = useServicesUIStore((s) => s.toggleManageService);
  const toggleEditStatus = useServicesUIStore((s) => s.toggleEditStatus);
  const toggleEditPaid = useServicesUIStore((s) => s.toggleEditPaid);
  const toggleEditService = useServicesUIStore((s) => s.toggleEditService);
  const toggleDeleteService = useServicesUIStore((s) => s.toggleDeleteService);

  const handleServiceIdAction = (e) =>
    handleServiceAction(e, services, setSelectedService, {
      toggleManageService,
      toggleEditStatus,
      toggleEditPaid,
      toggleEditService,
      toggleDeleteService,
    });

  return { handleServiceIdAction };
};
