import { Router } from "express";
import * as messageController from "../controller/messageController.js";

const indexRouter = Router();

indexRouter.get("/", messageController.renderIndex);

indexRouter
  .route("/new")
  .get(messageController.renderMessageForm)
  .post(messageController.postNewMessage);

indexRouter.get("/:messageId", messageController.openCertainMessage);
export default indexRouter;
