
const express = require('express');

const process = (app) => {

    app.use(express.json());

    const fetchData = async (
        full_name,
        bn,
        noft_data,
        phone_data,
        county,
        acc_type,
        WA
    ) => {

        const response = await fetch(
            "https://rocketietest.getenjoyment.net/Farmnet/Login/Create_account.php",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    fullName: full_name,
                    business_name: bn,
                    notf: noft_data,
                    phone: phone_data,
                    current_county: county,
                    account_type: acc_type,
                    whatsapp: WA
                }),
                signal: AbortSignal.timeout(30000)
            }
        );

        const responseText = await response.text();

        console.log("PHP STATUS:", response.status);
        console.log("PHP RESPONSE:", responseText);

        if (!response.ok) {
            throw new Error(
                `PHP server returned HTTP ${response.status}: ${responseText}`
            );
        }

        let data;

        try {
            data = JSON.parse(responseText);
        } catch (error) {
            throw new Error(
                "PHP returned invalid JSON: " + responseText
            );
        }

        return data;
    };


    app.post("/farmnet_create_account", async (req, res) => {

        try {

            const {
                fullName,
                business_name,
                notf,
                phone,
                current_county,
                account_type,
                whatsapp
            } = req.body;

            // Validate required fields
            if (
                !fullName ||
                !phone ||
                !current_county ||
                !account_type ||
                !whatsapp
            ) {

                return res.status(400).json({
                    message: "Missing required credentials"
                });

            }

            // Send details to PHP
            const data = await fetchData(
                String(fullName),
                String(business_name || ''),
                String(notf || ''),
                String(phone),
                String(current_county),
                String(account_type),
                String(whatsapp)
            );

            console.log("Account creation result:", data);

            return res.status(200).json(data);

        } catch (error) {

            console.error("ACCOUNT CREATION ERROR:", error);

            return res.status(502).json({
                message: "Account creation failed",
                error: error.message
            });

        }

    });

};

module.exports = process;
