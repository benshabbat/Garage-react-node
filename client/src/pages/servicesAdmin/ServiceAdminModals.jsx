import EditStatusService from "../../components/edit/EditStatusService";
import EditPaidService from "../../components/edit/EditPaidService";
import ManageService from "../../components/manage/ManageService";
import DeleteService from "../../components/delete/DeleteService";

export default function ServiceAdminModals() {
  return (
    <>
      <ManageService />
      <EditStatusService />
      <EditPaidService />
      <DeleteService />
    </>
  );
}
