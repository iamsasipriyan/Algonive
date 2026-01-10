const express = require("express");
const router = express.Router();
const Member = require("../models/Member");

/**
 * ✅ GET all members
 * This MUST return res.json(), otherwise browser keeps loading
 */
router.get("/", async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.json(members); // ✅ IMPORTANT
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch members" });
  }
});

/**
 * ✅ ADD member
 */
router.post("/", async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name and email required" });
    }

    const exists = await Member.findOne({ email });
    if (exists) {
      return res.status(409).json({ message: "Member already exists" });
    }

    const member = new Member({ name, email });
    await member.save();

    res.status(201).json(member);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add member" });
  }
});

module.exports = router;
