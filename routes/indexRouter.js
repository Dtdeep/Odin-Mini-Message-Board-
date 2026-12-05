import { Router } from "express";

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

const indexRouter = Router();

indexRouter.get("/", (req, res) => {
  res.render("pages/index", { messages: messages });
});

indexRouter
  .route("/new")
  .get((req, res) => {
    res.render("pages/form");
  })
  .post((req, res) => {
    messages.push({
      text: req.body.message,
      user: req.body.authorName,
      added: new Date(),
    });
    res.redirect("/");
  });
export default indexRouter;
