const express = require("express");
const router = express.Router();
const Guest = require("../models/Guest");

// Home
router.get("/", (req, res) => {
    res.render("index");
});

// Invitation logic
router.post("/invite", async (req, res) => {
    const { name } = req.body;

    const guest = new Guest({ name });
    await guest.save();

    res.render("invite", { guest });
});

module.exports = router;
