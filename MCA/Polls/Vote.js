const express = require('express');
//const app = express();


const process = (app) => {
app.use(express.json());
//const myID = 38
//const user_ID = 0
//const amount = 0

  const fetchData = async (name_data) => {
    try {

      const response = await fetch("http://rocketietest.getenjoyment.net/MCA/Polls/cast_poll.php", {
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

  app.post("/vote_mca", async (req, res) => {

    const { name } = req.body;
       if ( !name ) {
           return console.log('missing credentials');
       }

  const name_data  = name.toString();


 
 
    
    const data = await fetchData(name_data);   // call your function

    res.json(data);                   // send to browser

  });


}


module.exports = process;
