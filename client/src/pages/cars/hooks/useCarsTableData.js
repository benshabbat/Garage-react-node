import { useEffect } from "react";
import { useAdminStore } from "../../../stores/adminStore";
import { useCarAdminHandlers } from "./useCarAdminHandlers";
import { useTableData } from "../../../hooks/useTableData";
import { carFilterFn } from "../../../utils/filterUtils";

const carToCsvRow = (c) => ({
  numberPlate: c.numberPlate,
  brand: c.brand,
  km: c.km,
  owner: c.owner?.username || "",
});

export function useCarsTableData() {
  const cars = useAdminStore((s) => s.cars);
  const getCarsByType = useAdminStore((s) => s.getCarsByType);
  const { handleCar: handleCarAction } = useCarAdminHandlers();

  const {
    displayData: displayCars,
    handleSearch,
    handleExport,
  } = useTableData(cars, carFilterFn, { toCsvRow: carToCsvRow, csvName: "cars" });

  useEffect(() => {
    getCarsByType();
  }, [getCarsByType]);

  return { displayCars, handleSearch, handleCarAction, handleExport };
}
