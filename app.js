import express from "express";
import path from "node:path";
import indexRouter from "./routes/indexRouter.js";
import { body, validationResult } from "express-validator";

const app = express();

app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");
const assetsPath = path.join(import.meta.dirname, "public");
app.use(express.static(assetsPath));
app.use(express.urlencoded({ extended: true }));

app.use("/", indexRouter);

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).send(error);
});

app.listen(process.env.PORT || 8080, (error) => {
  if (error) {
    throw error;
  }
  console.log("Its working dawg");
});
