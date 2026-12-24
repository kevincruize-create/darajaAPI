
const axios = require("axios");

const sendNotifications =
  require("./SendNotification");

async function sendRoomNotification(message, token_ID) {

  try {

    console.log("TOKEN ID RECEIVED:", token_ID);

    if (!token_ID) {
      throw new Error("token_ID was not provided");
    }

    console.log("Fetching push token from PHP...");

    const response = await axios.get(
      "http://rocketietest.getenjoyment.net/MCA/Notifications/Upvote_notf.php",
      {
        params: {
          token_ID: token_ID
        },
        timeout: 15000
      }
    );

    console.log("PHP RESPONSE:", response.data);

    const data = response.data;

    if (!data.success || !data.push_token) {
      throw new Error(
        data.message || "Push token not found"
      );
    }

    const tokens = [data.push_token];

    console.log("VALID TOKEN FOUND:", tokens.length);

    const result = await sendNotifications(
      tokens,
      "Your Post got an Upvote",
      message,
      {
        type: "NEW_OFFER"
      }
    );

    return result;

  } catch (error) {

    console.error(
      "FAILED TO SEND NOTIFICATION:",
      error.message
    );

    throw error;
  }
}

module.exports = sendRoomNotification;
