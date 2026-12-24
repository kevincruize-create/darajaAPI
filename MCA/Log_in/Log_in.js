const express = require('express');
//const app = express();


const process = (app) => {
app.use(express.json());
//const myID = 38
//const user_ID = 0
//const amount = 0

  const fetchData = async (notf_data, name_data, password_data) => {
    try {

      const response = await fetch("http://rocketietest.getenjoyment.net/MCA/Log_in/Log_in.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
           name: name_data,
           password: password_data,
           notf: notf_data
        }),
      });

      const data = await response.json();

      return data;

    } catch (error) {
      console.error(error);
    }
  };

  app.post("/mca_login", async (req, res) => {

    const { username, password, notf } = req.body;
       if ( !username ) {
           return console.log('missing credentials');
       }
  console.log('all data', username, password, notf)
  const name_data  = username.toString();
  const password_data  = password.toString();
  const notf_data  = notf.toString();

 
 
    
    const data = await fetchData(notf_data, name_data, password_data);   // call your function

    res.json(data);                   // send to browser

  });


}


module.exports = process;
