const express = require("express");
const app = express();

app.use(express.json());

let adLink = "PUT_YOUR_ADSTERRA_LINK_HERE";

let users = {};

const VIDEOS_LIMIT = 10;
const TIME_LIMIT = 10 * 60 * 1000;

app.post("/watch", (req, res) => {

    const userId = req.body.userId;

    if (!userId) {
        return res.status(400).json({ error: "userId required" });
    }

    if (!users[userId]) {
        users[userId] = {
            videoCount: 0,
            lastAdTime: 0
        };
    }

    users[userId].videoCount++;

    const now = Date.now();
    let showAd = false;

    if (users[userId].videoCount >= VIDEOS_LIMIT) showAd = true;

    if (now - users[userId].lastAdTime >= TIME_LIMIT) showAd = true;

    if (showAd) {
        users[userId].videoCount = 0;
        users[userId].lastAdTime = now;

        return res.json({
            showAd: true,
            adLink: adLink
        });
    }

    res.json({ showAd: false });
});

app.listen(3000, () => {
    console.log("Server running");
});