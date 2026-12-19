const express = require('express');
//const app = express();


const process = (app) => {
app.use(express.json());
//const myID = 38
//const user_ID = 0
//const amount = 0

  const fetchData = async (notf_data, name_data, password_data) => {
    try {

      const response = await fetch("http://rocketietest.getenjoyment.net/MCA/Log_in/create_account.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
           fullName: name_data,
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

  app.post("/mca_create_acc", async (req, res) => {

    const { name, notf, password } = req.body;
       if ( !phone ) {
           return console.log('missing credentials');
       }

  const name_data  = name.toString();
  const password_data  = password.toString();
  const notf_data  = notf.toString();

 
 
    
    const data = await fetchData(notf_data, name_data, password_data);   // call your function

    res.json(data);                   // send to browser

  });


}


module.exports = process;
