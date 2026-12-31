const express = require('express');
//const app = express();


const process = (app) => {
app.use(express.json());
//const myID = 38
//const user_ID = 0
//const amount = 0

  const fetchData = async () => {
    try {

      const response = await fetch("http://rocketietest.getenjoyment.net/MCA/Polls/total_poll.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          offer_type: '',
          myID: ''
       
        }),
      });

      const data = await response.json();

      return data;

    } catch (error) {
      console.error(error);
    }
  };

  app.post("/display_total_polls", async (req, res) => {


    
    const data = await fetchData();   // call your function

    res.json(data);                   // send to browser

  });


}


module.exports = process;
