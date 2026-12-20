const express = require('express');
//const app = express();


const process = (app) => {
app.use(express.json());
//const myID = 38
//const user_ID = 0
//const amount = 0

  const fetchData = async (offer_data, offerid_data) => {
    try {

      const response = await fetch("http://rocketietest.getenjoyment.net/MCA/Offers/Edit_offer.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
            offer_ID: offerid_data,
            offer: offer_data
        }),
      });

      const data = await response.json();

      return data;

    } catch (error) {
      console.error(error);
    }
  };

  app.post("/edit_mca_post", async (req, res) => {

    const {  offer_ID, offer } = req.body;
       if ( !offer ) {
           return console.log('missing credentials');
       }

  const offer_data  = offer.toString();
  const offerid_data  = offer_ID.toString();

 
 
    
    const data = await fetchData(offer_data, offerid_data);   // call your function

    res.json(data);                   // send to browser

  });


}


module.exports = process;
