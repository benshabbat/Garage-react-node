import { deleteCar } from "../../../api/services/carApi";
import { useAdminStore } from "../../../stores/adminStore";
import { useCarsUIStore } from "../../../stores/uiStores";
import { useToastAction } from "../../../hooks/useToastAction";

/** Selected car + confirm handler for the delete-car modal. */
export function useDeleteCar() {
  const getCarsByType = useAdminStore((s) => s.getCarsByType);
  const selectedCar = useCarsUIStore((s) => s.selectedCar);
  const isOpen = useCarsUIStore((s) => s.deleteCarOpen);
  const toggle = useCarsUIStore((s) => s.toggleDeleteCar);
  const closeModals = useCarsUIStore((s) => s.closeModals);
  const run = useToastAction();

  const onDelete = (e) => {
    e.preventDefault();
    const ownerId = selectedCar.owner?._id ?? selectedCar.owner;
    run(() => deleteCar(selectedCar._id, ownerId), {
      success: "Car deleted ✓",
      onSuccess: () => {
        closeModals("deleteCarOpen", "manageCarOpen");
        getCarsByType();
      },
    });
  };

  return { car: selectedCar, isOpen, toggle, onDelete };
}
