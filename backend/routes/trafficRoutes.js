
const express = require("express");
const Traffic = require("../models/Traffic");

const router = express.Router();

// GET: Fetch all traffic records
router.get("/", async (req, res) => {
  try {
    const traffic = await Traffic.find().sort({ createdAt: -1 });

    res.status(200).json(traffic);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// POST: Add a new traffic record
router.post("/", async (req, res) => {
  try {
    const newTraffic = new Traffic(req.body);
    const savedTraffic = await newTraffic.save();

    res.status(201).json(savedTraffic);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

module.exports = router;
