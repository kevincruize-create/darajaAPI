const express = require('express');

const process = (app) => {
  app.use(express.json());

  const fetchData = async (payload) => {
    try {
      const response = await fetch("http://rocketietest.getenjoyment.net/Farmnet/Login/Edit_profile.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload),
      });

      const rawText = await response.text();

      try {
        return { status: response.status, body: JSON.parse(rawText) };
      } catch (parseErr) {
        console.error("PHP returned non-JSON:", rawText);
        return {
          status: 502,
          body: {
            success: false,
            message: "Invalid response from PHP server.",
            debug: rawText
          }
        };
      }
    } catch (error) {
      console.error("Node fetch error:", error);
      return {
        status: 500,
        body: { success: false, message: "Failed to reach PHP server." }
      };
    }
  };

  app.post("/farmnet_edit_account", async (req, res) => {
    const result = await fetchData(req.body);
    res.status(result.status).json(result.body);
  });
};

module.exports = process;
