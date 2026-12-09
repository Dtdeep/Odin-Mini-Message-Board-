import * as queries from "../db/queries.js";
import { body, query, matchedData, validationResult } from "express-validator";

const validateMessage = [
  body("userName").trim().notEmpty().withMessage("Username is required"),
  body("message").trim().notEmpty().withMessage("Message is required"),
];

export const renderIndex = async (req, res) => {
  const allRows = await queries.getAllMessages();
  console.table(allRows);
  res.render("pages/index", { messages: allRows });
};

export const renderMessageForm = (req, res) => {
  res.render("pages/form");
};

export const postNewMessage = [
  validateMessage,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).render("pages/form", { errors: errors.array() });
      return;
    }
    const { message, username } = matchedData(req);
    await queries.insertNewMesssage(message, username);
    res.redirect("/");
  },
];

export const openCertainMessage = async (req, res) => {
  const certainMessage = await queries.selectCertainMessage(
    Number(req.params.messageId),
  );

  if (certainMessage.length <= 0) {
    throw new Error("Does not Exist");
    return;
  }
  res.render("pages/message", { message: certainMessage[0] });
};
