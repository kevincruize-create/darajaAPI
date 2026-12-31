const express = require('express');
//const app = express();


const process = (app) => {
app.use(express.json());
//const myID = 38
//const user_ID = 0
//const amount = 0

  const fetchData = async (name_data) => {
    try {

      const response = await fetch("http://rocketietest.getenjoyment.net/MCA/Polls/Display_polls.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name_data
       
        }),
      });

      const data = await response.json();

      return data;

    } catch (error) {
      console.error(error);
    }
  };

app.post("/display_mca_votes", async (req, res) => {
  try {
    const name = req.body.name || "";

    const data = await fetchData(name);

    res.json(data);

  } catch (error) {
    console.error("Error displaying MCA votes:", error);

    res.status(500).json({
      error: "Failed to fetch MCA votes"
    });
  }
});


}


module.exports = process;
