const express = require('express');
const http = require("http");
const cors = require("cors");
const router = express.Router();
const axios = require("axios");
const fs = require("fs");
const moment = require("moment");


const path = require('path');
//const fs = require("fs");
const { Server } = require("socket.io");



const port = process.env.PORT||3001;

const app = express();
app.use(cors());
const server = http.createServer(app);
// https://github.com/alvin-kiveu/Mpesa-Daraja-Api-NODE.JS/blob/master/app.js

const log_in = require('./farmnet/Log_in/Log_in')
const create_account = require('./farmnet/Log_in/Create_account')
const personal_info = require('./farmnet/Log_in/Personal_info')
const edit_info = require('./farmnet/Log_in/Edit_profile')

const Display_offers = require('./farmnet/Offers/Display_offers_fn')
const my_offer = require('./farmnet/Offers/My_offer')
const post_offer = require('./farmnet/Offers/Post_offer')
const delete_offer = require('./farmnet/Offers/Delete_offer')
const edit_offer = require('./farmnet/Offers/Edit_post')

//notifications
const upvote_notf = require("./MCA/Upvote_notification/TestNotification");
const post_notf = require("./MCA/Post_notification/TestNotification");
const comment_notf = require("./MCA/Comment_notification/TestNotification");

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});//

log_in(app)
create_account(app)
personal_info(app)
edit_info(app)

Display_offers(app)
my_offer(app)
post_offer(app)
delete_offer(app)
edit_offer(app)

upvote_notf(app)
post_notf(app)
comment_notf(app)

app.get("/", (req, res) => {
  res.status(200).send("OK");
});

app.get("/keep_awake", async (req, res) => {
  return res.send("cron job working");
});

server.listen(port, () => {
  console.log(`Server running on ${port}`);
});
