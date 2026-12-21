import { useEffect } from "react";
import { useAdminStore } from "../../../stores/adminStore";
import { useServiceAdminHandlers } from "./useServiceAdminHandlers";
import { useTableData } from "../../../hooks/useTableData";
import { serviceFilterFn } from "../utils/serviceValidation";

const serviceToCsvRow = (s) => ({
  car: s.car?.numberPlate || "",
  title: s.title,
  description: s.description,
  price: s.price,
  paid: s.paid ? "Paid" : "Unpaid",
  status: s.status,
});

export function useServiceAdminTableData() {
  const services = useAdminStore((s) => s.services);
  const getServicesByType = useAdminStore((s) => s.getServicesByType);
  const { handleServiceIdAction } = useServiceAdminHandlers();

  const {
    displayData: displayServices,
    handleSearch,
    handleExport,
  } = useTableData(services, serviceFilterFn, { toCsvRow: serviceToCsvRow, csvName: "services" });

  useEffect(() => {
    getServicesByType();
  }, [getServicesByType]);

  return { displayServices, handleSearch, handleServiceIdAction, handleExport };
}
