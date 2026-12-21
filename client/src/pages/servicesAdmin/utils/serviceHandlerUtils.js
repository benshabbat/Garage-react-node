import { createActionHandler } from "../../../utils/handlerUtils";

export const handleServiceAction = createActionHandler(
  {
    manage: "toggleManageService",
    editStatus: "toggleEditStatus",
    editPaid: "toggleEditPaid",
    editService: "toggleEditService",
    deleteService: "toggleDeleteService",
  },
  "toggleManageService"
);
