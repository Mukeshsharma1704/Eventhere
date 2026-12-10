const express = require("express");
const router = express.Router();
const { sendContactEmail } = require("../utils/email");

router.post("/", async (req, res) => {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
        return res.status(400).json({ error: "All fields are required." });
    }

    try {
        await sendContactEmail(name, email, subject, message);
        res.status(200).json({ message: "Thank you! Your message has been sent." });
    } catch (error) {
        res.status(500).json({ error: "Failed to send message. Please try again later." });
    }
});

module.exports = router;