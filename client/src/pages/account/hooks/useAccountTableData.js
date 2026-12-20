import { useUserStore } from "../../../stores/userStore";
import { useAccountUIStore } from "../../../stores/uiStores";
import useFilteredData from "../../../hooks/useFilteredData";
import { carFilterFn } from "../../../utils/filterUtils";
import { handleCarAction } from "../utils/accountHandlerUtils";

export function useAccountTableData() {
  const cars = useUserStore((s) => s.user?.cars);
  const setSelectedCar = useAccountUIStore((s) => s.setSelectedCar);
  const toggleReqService = useAccountUIStore((s) => s.toggleReqService);
  const toggleServices = useAccountUIStore((s) => s.toggleServices);

  const { displayData: displayCars, handleSearch } = useFilteredData(cars, carFilterFn);

  const handleCar = (e) =>
    handleCarAction(e, cars, setSelectedCar, { toggleReqService, toggleServices });

  return { displayCars, handleSearch, handleCar };
}
