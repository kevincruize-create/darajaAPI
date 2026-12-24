
const axios = require("axios");

const sendNotifications = require("./SendNotification");

async function sendRoomNotification(message, token_ID) {

  try {

    console.log("Fetching push tokens from PHP...");

    const response = await axios.get(
      "http://rocketietest.getenjoyment.net/MCA/Notifications/Upvote_notf.php",
      {
        params: {
          token_ID
        },
        timeout: 15000
      }
    );

    console.log("PHP response:", response.data);

    // Extract the push token directly from PHP
    const users = response.data;

    let tokens = [];

    if (Array.isArray(users)) {

      tokens = users
        .map(user => user.push_token)
        .filter(Boolean);

    } else if (users && users.push_token) {

      // PHP returned a single object
      tokens = [users.push_token];

    }

    console.log("Tokens found:", tokens.length);

    if (tokens.length === 0) {

      throw new Error("No valid push tokens found");

    }

    console.log("Notification message:", message);

    // Send notification through Expo
    const result = await sendNotifications(

      tokens,

      "Your Post got an Upvote",

      message,

      {
        type: "NEW_OFFER"
      }

    );

    console.log("NOTIFICATION PROCESS COMPLETED");

    return result;

  } catch (error) {

    console.error("Failed to send room notifications:");

    console.error(
      error.response?.data || error.message
    );

    throw error;

  }

}

module.exports = sendRoomNotification;
