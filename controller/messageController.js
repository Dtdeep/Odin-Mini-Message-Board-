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

export const renderIndex = (req, res) => {
  res.render("pages/index", { messages: messages });
};

export const renderMessageForm = (req, res) => {
  res.render("pages/form");
};

export const postNewMessage = (req, res) => {
  messages.push({
    text: req.body.message,
    user: req.body.authorName,
    added: new Date(),
  });
  res.redirect("/");
};

export const openCertainMessage = (req, res) => {
  const isNumberNDoesExist =
    typeof Number(req.params.messageId) === "number" &&
    Number(req.params.messageId) < messages.length;
  if (isNumberNDoesExist) {
    const indexOfMessage = Number(req.params.messageId);
    res.render("pages/message", { message: messages[indexOfMessage] });
    console.log("success", indexOfMessage);
    return;
  }
  throw new Error("Does not Exist");
};
