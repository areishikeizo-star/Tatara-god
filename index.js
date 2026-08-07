const fs = require("fs");
const { login } = require("ws3-fca");

const appState = JSON.parse(fs.readFileSync("appstate.json", "utf8"));
const config = JSON.parse(fs.readFileSync("config.json", "utf8"));

login({ appState }, (err, api) => {
  if (err) return console.log(err);

  console.log("Bot is online!");

  api.listenMqtt((err, event) => {
    if (err) return console.log(err);

    if (event.type !== "message") return;
    if (!event.body) return;

    // Admin command
    if (
      event.senderID === config.adminID &&
      event.body === "/ping"
    ) {
      return api.sendMessage("Pong!", event.threadID);
    }

    // Auto reply
    api.sendMessage(
      "Hello! This is an auto reply.",
      event.threadID,
      null,
      event.messageID
    );
  });
});
