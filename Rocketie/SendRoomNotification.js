
const sendRoomNotification =
  require("./SendRoomNotification");

function TestNotification(app) {

  app.post("/test-notification-upvote", async (req, res) => {

    try {

      const message = req.body.message;
      const token_ID = req.body.token_ID;

      console.log("MESSAGE:", message);
      console.log("TOKEN ID:", token_ID);

      if (!message || !token_ID) {

        return res.status(400).json({
          success: false,
          message: "Message or token_ID missing",
          received: req.body
        });

      }

      const result = await sendRoomNotification(
        message,
        token_ID
      );

      return res.json({
        success: true,
        result: result
      });

    } catch (error) {

      console.error("NOTIFICATION ERROR:", error);

      return res.status(500).json({
        success: false,
        error: error.message
      });

    }

  });

}

module.exports = TestNotification;
