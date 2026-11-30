const express = require('express');
//const app = express();


const process = (app) => {
app.use(express.json());
//const myID = 38
//const user_ID = 0
//const amount = 0

  const fetchData = async (full_name, bn, noft_data, phone_data, county, acc_type, WA) => {
    try {

      const response = await fetch("http://rocketietest.getenjoyment.net/Farmnet/Login/Create_account.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
            fullName: full_name,
            business_name: bn,
            notf: notf_data,
            phone: phone_data,
            current_county: county,
            account_type: acc_type,
            whatsapp: WA
        }),
      });

      const data = await response.json();

      return data;

    } catch (error) {
      console.error(error);
    }
  };

  app.post("/farmnet_create_account", async (req, res) => {

    const { fullName, business_name, notf, phone, current_county, account_type, whatsapp } = req.body;
       if (!fullName || !business_name || !notf || !phone || !current_county || !account_type || !whatsapp ) {
           return console.log('missing credentials');
       }

  const full_name  = fullName.toString();
  const bn  = business_name.toString();
  const noft_data  = notf.toString();
  const phone_data  = phone.toString();
  const county  = current_county.toString();
  const acc_type  = account_type.toString();
  const WA  = whatsapp.toString();
 
 
    
    const data = await fetchData(full_name, bn, noft_data, phone_data, county, acc_type, WA);   // call your function

    res.json(data);                   // send to browser

  });


}


module.exports = process;
