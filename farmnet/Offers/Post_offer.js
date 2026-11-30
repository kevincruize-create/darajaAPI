const express = require('express');
//const app = express();


const process = (app) => {
app.use(express.json());
//const myID = 38
//const user_ID = 0
//const amount = 0

  const fetchData = async (ID, offer_data, type_data, latd_data, longt_data) => {
    try {

      const response = await fetch("http://rocketietest.getenjoyment.net/Farmnet/Offer/Place_offer.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
            user_ID: ID,

            offer: offer_data,

            type: type_data,

            latd: latd_data,

            longt: longt_data,
        }),
      });

      const data = await response.json();

      return data;

    } catch (error) {
      console.error(error);
    }
  };

  app.post("/post_fn_offer", async (req, res) => {

    const { user_ID, offer, type, latd, longt } = req.body;
       if (!user_ID || !offer || !type || !latd || !longt ) {
           return console.log('missing credentials');
       }

  const ID  = user_ID.toString();
  const offer_data  = offer.toString();
  const type_data  = type.toString();
  const latd_data  = latd.toString();
  const longt_data  = longt.toString();
 
 
    
    const data = await fetchData(ID, offer_data, type_data, latd_data, longt_data);   // call your function

    res.json(data);                   // send to browser

  });


}


module.exports = process;
