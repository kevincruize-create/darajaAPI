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
const update_notf = require("./MCA/Log_in/Update_notf");

//log in
const log_in_mca = require("./MCA/Log_in/Log_in");
const create_acc_mca = require("./MCA/Log_in/create_account");
const personal_info_mca = require("./MCA/Log_in/Get_details");

//offer
const Display_offers_mca = require('./MCA/Offers/Display_offers')
const my_offer_mca = require('./MCA/Offers/Display_my_offers.js')
const post_offer_mca = require('./MCA/Offers/post_offer')
const delete_offer_mca = require('./MCA/Offers/delete_post')
const edit_offer_mca = require('./MCA/Offers/Edit_post')
const upvote_mca = require('./MCA/Offers/Upvote')

//comments
const comment = require('./MCA/Offers/Comment')
const del_comment = require('./MCA/Offers/Delete_comment')
const disp_comment = require('./MCA/Offers/Display_Comment')

//polls
const vote = require('./MCA/Polls/Vote.js')
const diplay_candidates = require('./MCA/Polls/Display_candidates.js')
const disp_votes = require('./MCA/Polls/total_polls.js')

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});//

//mca
log_in_mca(app)
create_acc_mca(app)

//mca offer
Display_offers_mca(app)
post_offer_mca(app)
delete_offer_mca(app)
edit_offer_mca(app)
upvote_mca(app)
my_offer_mca(app)

log_in(app)
create_account(app)
personal_info(app)
edit_info(app)
personal_info_mca(app)

Display_offers(app)
my_offer(app)
post_offer(app)
delete_offer(app)
edit_offer(app)

//comments
 comment(app)
 del_comment(app)
 disp_comment(app)

// votes
vote(app)
diplay_candidates(app)
disp_votes(app)

upvote_notf(app)
post_notf(app)
comment_notf(app)
update_notf(app)

app.get("/", (req, res) => {
  res.status(200).send("OK");
});

app.get("/keep_awake", async (req, res) => {
  return res.send("cron job working");
});

server.listen(port, () => {
  console.log(`Server running on ${port}`);
});
