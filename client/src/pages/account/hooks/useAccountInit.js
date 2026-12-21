import { useEffect } from "react";
import { useAccountUIStore } from "../../../stores/uiStores";
import { useUserStore } from "../../../stores/userStore";

/** Loads the services of the car selected in "My Cars". */
export function useAccountInit() {
  const selectedCarId = useAccountUIStore((s) => s.selectedCar?._id);
  const getServicesByIdCar = useUserStore((s) => s.getServicesByIdCar);

  useEffect(() => {
    if (selectedCarId) getServicesByIdCar(selectedCarId);
  }, [selectedCarId, getServicesByIdCar]);
}
