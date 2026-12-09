import { query } from "express-validator";
import pool from "./Pool.js";

export const getAllMessages = async () => {
  const { rows } = await pool.query("SELECT * FROM messages");
  return rows;
};

export const insertNewMesssage = async (textMessage, userName) => {
  await pool.query(
    "INSERT INTO messages(textmessage, username) values ($1,$2)",
    [textMessage, userName],
  );
};

export const selectCertainMessage = async (messageId) => {
  const { rows } = await pool.query("SELECT * FROM messages where id = $1", [
    messageId,
  ]);

  return rows;
};
