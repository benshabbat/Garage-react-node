import { createActionHandler } from "../../../utils/handlerUtils";

/** "My Cars" row buttons: select the car, then open the matching view. */
export const handleCarAction = createActionHandler({
  "req-services": "toggleReqService",
  services: "toggleServices",
});
