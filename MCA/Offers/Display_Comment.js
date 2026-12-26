const express = require('express');
//const app = express();


const process = (app) => {
app.use(express.json());
//const myID = 38
//const user_ID = 0
//const amount = 0

  const fetchData = async (ID, comment_ID_data) => {
    try {

      const response = await fetch("http://rocketietest.getenjoyment.net/MCA/Offers/Comments/Display_comments.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          post_ID: comment_ID_data,
          myID: ID
       
        }),
      });

      const data = await response.json();

      return data;

    } catch (error) {
      console.error(error);
    }
  };

  app.post("/display_comments_mca", async (req, res) => {

    const { comment_ID, myID } = req.body;
        if (!myID || !comment_ID) {
          return console.log('missing credentials');
       }

  const ID  = myID.toString();
  const comment_ID_data  = comment_ID.toString();

    
    const data = await fetchData(ID, comment_ID_data);   // call your function

    res.json(data);                   // send to browser

  });


}


module.exports = process;
