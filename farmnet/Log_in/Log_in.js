const express = require('express');
//const app = express();


const process = (app) => {
app.use(express.json());
//const myID = 38
//const user_ID = 0
//const amount = 0

  const fetchData = async (notf_data, phone_data) => {
    try {

      const response = await fetch("http://rocketietest.getenjoyment.net/Farmnet/Login/Log_in.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
           phone: phone_data,
           notf: notf_data
        }),
      });

      const data = await response.json();

      return data;

    } catch (error) {
      console.error(error);
    }
  };

  app.post("/farmnet_login", async (req, res) => {

    const { phone, notf } = req.body;
       if ( !phone ) {
           return console.log('missing credentials');
       }

  const phone_data  = phone.toString();
  const notf_data  = notf.toString();

 
 
    
    const data = await fetchData(notf_data, phone_data);   // call your function

    res.json(data);                   // send to browser

  });


}


module.exports = process;
