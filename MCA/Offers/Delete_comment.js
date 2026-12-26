const express = require('express');
//const app = express();


const process = (app) => {
app.use(express.json());
//const myID = 38
//const user_ID = 0
//const amount = 0

  const fetchData = async (id) => {
    try {

      const response = await fetch("http://rocketietest.getenjoyment.net/MCA/Offers/Comments/Delete_comment.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
           offer_ID: id
        }),
      });

      const data = await response.json();

      return data;

    } catch (error) {
      console.error(error);
    }
  };

  app.post("/delete_mca_comment", async (req, res) => {

    const { offer_ID } = req.body;
       if ( !offer_ID ) {
           return console.log('missing credentials');
       }

  const id  = offer_ID.toString();


 
 
    
    const data = await fetchData(id);   // call your function

    res.json(data);                   // send to browser

  });


}


module.exports = process;
