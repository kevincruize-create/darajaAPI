const axios = require("axios");

const sendNotifications =
  require("./SendNotification");


async function sendRoomNotification(message, token_ID) {

  try {

    console.log(
      "Fetching push tokens from PHP..."
    );

    const response = await axios.get(
      "https://rocketietest.getenjoyment.net/MCA/Notifications/Upvote_notf.php",
      {
        params: {
           token_ID
        }
      }
    );

    console.log(
      "PHP response:",
      response.data
    );

    const users = response.data;

    if (!Array.isArray(users)) {

      throw new Error(
        "PHP did not return an array of users"
      );
    }

    console.log(
      "Users received:",
      users.length
    );


    const tokens = users
      .map(
        user => user.push_token
      )
      .filter(Boolean);


    console.log(
      "Tokens found:",
      tokens.length
    );


    if (tokens.length === 0) {

      throw new Error(
        "No push tokens were found"
      );
    }


    // This is the EXACT message from React
    const notificationMessage = message;


    console.log(
      "Notification message:",
      notificationMessage
    );


    const result =
      await sendNotifications(

        tokens,

        "Your Post got a Comment",

        notificationMessage,

        {
          type: "NEW_OFFER"
        }

      );


    return result;

  } catch (error) {

    console.error(
      "Failed to send room notifications:"
    );

    console.error(
      error.response?.data ||
      error.message
    );

    throw error;
  }
}


module.exports =
  sendRoomNotification;
