require("dotenv").config();


const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("CampusShield Backend Running");
});

app.get("/whois", async (req, res) => {

    const domain = req.query.domain;

    if (!domain) {
        return res.status(400).json({
            error: "Domain Missing"
        });
    }

    const url =
        "https://api.whoisfreaks.com/v1.0/whois";

    try {

        console.log("Checking :", domain);

        const response = await axios.get(url, {
            params: {
                apiKey: process.env.WHOIS_API_KEY,
                whois: "live",
                domainName: domain
            }
        });

        console.log("SUCCESS");

        res.json(response.data);

    } catch (err) {

        console.log("========== ERROR ==========");

        if (err.response) {

            console.log("STATUS :", err.response.status);
            console.log("HEADERS :", err.response.headers);
            console.log("BODY :", err.response.data);

        } else {

            console.log(err.message);

        }

        res.status(500).json({
            error: "Whois API Failed"
        });

    }

});

app.listen(PORT, () => {

    console.log("Server running on port", PORT);

});
app.post("/safebrowsing", async (req, res) => {

    try {

        const response = await axios.post(

            "https://safebrowsing.googleapis.com/v4/threatMatches:find",

            req.body,

            {
                params: {
                    key: process.env.THREAT_API_KEY
                }
            }

        );

        res.json(response.data);

    } catch (err) {

        console.log("SAFE BROWSING ERROR");

        if (err.response) {

            console.log(err.response.status);
            console.log(err.response.data);

        } else {

            console.log(err.message);

        }

        res.status(500).json({
            error: "Safe Browsing Failed"
        });

    }

});