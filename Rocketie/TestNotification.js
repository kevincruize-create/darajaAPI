
const sendRoomNotification =
  require("./SendRoomNotification");

function TestNotification(app) {

  app.post(
    "/test-notification-upvote",
    async (req, res) => {

      console.log("================================");
      console.log("TEST NOTIFICATION REQUEST");
      console.log("================================");

      try {

        const message = req.body?.message;
        const token_ID = req.body?.token_ID;

        console.log("Message:", message);
        console.log("Token ID:", token_ID);

        if (!message) {
          return res.status(400).json({
            success: false,
            message: "Notification message is missing"
          });
        }

        if (!token_ID) {
          return res.status(400).json({
            success: false,
            message: "Token ID is missing"
          });
        }

        const result = await sendRoomNotification(
          message,
          token_ID
        );

        return res.status(200).json({
          success: true,
          message: "Notifications sent successfully",
          result
        });

      } catch (error) {

        console.error("TEST NOTIFICATION ERROR:", error);

        return res.status(500).json({
          success: false,
          message: "Failed to send notifications",
          error: error.message
        });

      }
    }
  );
}

module.exports = TestNotification;
