import ManageCar from "../../components/manage/ManageCar";
import DeleteCar from "../../components/delete/DeleteCar";

// CreateService and EditCar are rendered inside ManageCar, the only place that opens them.
// Rendering them here as well stacked two copies of each modal, and Escape toggled both.
export default function CarModals() {
  return (
    <>
      <ManageCar />
      <DeleteCar />
    </>
  );
}
