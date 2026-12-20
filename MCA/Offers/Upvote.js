const express = require('express');
//const app = express();


const process = (app) => {
app.use(express.json());
//const myID = 38
//const user_ID = 0
//const amount = 0

  const fetchData = async (id, my_id) => {
    try {

      const response = await fetch("http://rocketietest.getenjoyment.net/MCA/Offers/Check_upvote.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
           offer_ID: id,
           myID: my_id
        }),
      });

      const data = await response.json();

      return data;

    } catch (error) {
      console.error(error);
    }
  };

  app.post("/upvote", async (req, res) => {

    const { offer_ID, myID } = req.body;
       if ( !offer_ID ) {
           return console.log('missing credentials');
       }

  const id  = offer_ID.toString();
  const my_id  = myID.toString();

 
 
    
    const data = await fetchData(id, my_id);   // call your function

    res.json(data);                   // send to browser

  });


}


module.exports = process;
