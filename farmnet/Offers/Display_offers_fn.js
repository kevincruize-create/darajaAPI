const express = require('express');
//const app = express();


const process = (app) => {
app.use(express.json());
//const myID = 38
//const user_ID = 0
//const amount = 0

  const fetchData = async (ID, offer_type_data) => {
    try {

      const response = await fetch("http://rocketietest.getenjoyment.net/Farmnet/Offer/Display_offers.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          offer_type: offer_type_data,
          myID: ID
       
        }),
      });

      const data = await response.json();

      return data;

    } catch (error) {
      console.error(error);
    }
  };

  app.post("/display_offers_fn", async (req, res) => {

    const { offer_type, myID } = req.body;
        if (!myID || !offer_type) {
          return console.log('missing credentials');
       }

  const ID  = myID.toString();
  const offer_type_data  = offer_type.toString();

    
    const data = await fetchData(ID, offer_type_data);   // call your function

    res.json(data);                   // send to browser

  });


}


module.exports = process;
