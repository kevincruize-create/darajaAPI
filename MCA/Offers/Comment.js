const express = require('express');
//const app = express();


const process = (app) => {
app.use(express.json());
//const myID = 38
//const user_ID = 0
//const amount = 0

  const fetchData = async (ID, offer_data, post_ID) => {
    try {

      const response = await fetch("http://rocketietest.getenjoyment.net/MCA/Offers/Comments/Add_comment.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
            user_ID: ID,

            offer: offer_data,

            post_ID

        }),
      });

      const data = await response.json();

      return data;

    } catch (error) {
      console.error(error);
    }
  };

  app.post("/post_mca_comment", async (req, res) => {

    const { user_ID, comment, postID } = req.body;
       if (!user_ID || !comment || !postID ) {
           return console.log('missing credentials');
       }

  const ID  = user_ID.toString();
  const offer_data  = comment.toString();
  const post_ID  = postID.toString();

 
 
    
    const data = await fetchData(ID, offer_data, post_ID);   // call your function

    res.json(data);                   // send to browser

  });


}


module.exports = process;
