
const axios = require("axios");

const sendNotifications = require("./SendNotification");

async function sendRoomNotification(message, token_ID) {

  try {

    console.log("Fetching push token from PHP...");

    const response = await axios.get(
      "https://rocketietest.getenjoyment.net/MCA/Notifications/Upvote_notf.php",
      {
        params: {
          token_ID: token_ID
        }
      }
    );

    console.log("PHP response:", response.data);

    const data = response.data;

    if (!data.success || !data.push_token) {

      throw new Error(
        data.message || "No push token received from PHP"
      );

    }

    const token = data.push_token;

    console.log("Token received:", token);

    const tokens = [token];

    const result = await sendNotifications(

      tokens,

      "Your Post got an Upvote",

      message,

      {
        type: "NEW_OFFER"
      }

    );

    console.log("Notification sending completed");

    return result;

  } catch (error) {

    console.error(
      "Failed to send room notifications:"
    );

    console.error(
      error.response?.data || error.message
    );

    throw error;
  }
}

module.exports = sendRoomNotification;
