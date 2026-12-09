import * as queries from "../db/queries.js";
import { body, param, matchedData, validationResult } from "express-validator";

const validateMessage = [
  body("userName").trim().notEmpty().withMessage("Username is required"),
  body("message").trim().notEmpty().withMessage("Message is required"),
];

const viladateId = [
  param("messageId")
    .isNumeric()
    .withMessage("messageId can only be an integer"),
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

export const openCertainMessage = [
  viladateId,
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      res.status(400).send(`
        <h1>Errors:</h1>
        <ul>
            ${errors
              .array()
              .map((error) => `<li>${error.msg}</li>`)
              .join("")}
        </ul>
        <a href="/">Go Back To Home</a>
        `);
    }
    const { messageId } = matchedData(req);

    const certainMessage = await queries.selectCertainMessage(messageId);

    if (certainMessage.length <= 0) {
      res
        .status(404)
        .send(`<h1>404 Error Not Found</h1><a href="/">Go Back To Home</a>`);
      return;
    }
    res.render("pages/message", { message: certainMessage[0] });
  },
];
