import { useAdminStore } from "../../../stores/adminStore";
import { useCarsUIStore } from "../../../stores/uiStores";
import { handleCarAction } from "../utils/carHandlerUtils";

/** Click handler for the cars table / manage modal buttons (selects the car, opens a modal). */
export const useCarAdminHandlers = () => {
  const cars = useAdminStore((s) => s.cars);
  const setSelectedCar = useCarsUIStore((s) => s.setSelectedCar);
  const toggleManageCar = useCarsUIStore((s) => s.toggleManageCar);
  const toggleEditCar = useCarsUIStore((s) => s.toggleEditCar);
  const toggleCreateService = useCarsUIStore((s) => s.toggleCreateService);
  const toggleDeleteCar = useCarsUIStore((s) => s.toggleDeleteCar);

  const handleCar = (e) =>
    handleCarAction(e, cars, setSelectedCar, {
      toggleManageCar,
      toggleEditCar,
      toggleCreateService,
      toggleDeleteCar,
    });

  return { handleCar };
};
