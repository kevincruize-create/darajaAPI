const sendRoomNotification = require("./SendRoomNotification");

function TestNotification(app) {
  app.post("/test-notification-comment", async (req, res) => {
    console.log("================================");
    console.log("TEST NOTIFICATION REQUEST RECEIVED");
    console.log("================================");

    try {
      // Get message and token_ID sent by React
      // Get message, token_ID, and title sent by React
const { message, token_ID, title } = req.body;

// ... existing validation ...

// Pass message, token_ID, AND title to sendRoomNotification
const result = await sendRoomNotification(message, token_ID, title || "New Notification");


      console.log("Message received from React:", message);
      console.log("token_ID received from React:", token_ID);

      // Validate both message and token_ID
      if (!message) {
        return res.status(400).json({
          success: false,
          message: "Notification message is missing"
        });
      }

      if (token_ID === undefined || token_ID === null || token_ID === "") {
        return res.status(400).json({
          success: false,
          message: "token_ID is missing"
        });
      }

      // Pass BOTH message and token_ID to sendRoomNotification
      const result = await sendRoomNotification(message, token_ID);

      res.status(200).json({
        success: true,
        message: "Notifications sent successfully",
        result
      });
    } catch (error) {
      console.error("TEST NOTIFICATION ERROR:");
      console.error(error);

      res.status(500).json({
        success: false,
        message: "Failed to send notifications",
        error: error.message
      });
    }
  });
}

module.exports = TestNotification;
