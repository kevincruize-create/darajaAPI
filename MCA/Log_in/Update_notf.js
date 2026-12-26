const express = require('express');
//const app = express();


const process = (app) => {
app.use(express.json());
//const myID = 38
//const user_ID = 0
//const amount = 0

  const fetchData = async (notf_data, myID_data) => {
    try {

      const response = await fetch("http://rocketietest.getenjoyment.net/MCA/Notifications/Update_notification.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
           myID: myID_data,
   
           notf: notf_data
        }),
      });

      const data = await response.json();

      return data;

    } catch (error) {
      console.error(error);
    }
  };

  app.post("/update_notf", async (req, res) => {

    const { myID, notf } = req.body;
       if ( !myID ) {
           return console.log('missing credentials');
       }
 // console.log('all data', username, password, notf)
  const myID_data  = myID.toString();
  
  const notf_data  = notf.toString();

 
 
    
    const data = await fetchData(notf_data, myID_data);   // call your function

    res.json(data);                   // send to browser

  });


}


module.exports = process;
