const express = require('express');
//const app = express();


const process = (app) => {
app.use(express.json());
//const myID = 38
//const user_ID = 0
//const amount = 0

  const fetchData = async (ID, my_name, phone_data, acc_type, WA) => {
    try {

      const response = await fetch("http://rocketietest.getenjoyment.net/Farmnet/Login/Edit_profile.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          myID: ID,
          myname: my_name,
          phone_num: phone_data,
          whatsapp: WA,
          set_type: acc_type
        }),
      });

      const data = await response.json();

      return data;

    } catch (error) {
      console.error(error);
    }
  };

  app.post("/farmnet_edit_account", async (req, res) => {

    const { myID, myname, phone_num, whatsapp, set_type } = req.body;
  
  const ID  = myID.toString();
  const my_name  = myname.toString();
  const phone_data  = phone_num.toString();
  const acc_type  = set_type.toString();
  const WA  = whatsapp.toString();
 
 
    
    const data = await fetchData(ID, my_name, phone_data, acc_type, WA);   // call your function

    res.json(data);                   // send to browser

  });


}


module.exports = process;
