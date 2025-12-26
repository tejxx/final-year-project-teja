const express = require("express");
const router = express.Router();
const Journey = require("../models/journey");

// GET all journeys
router.get("/", async (req, res) => {
  try {
    const journeys = await Journey.find();
    res.json(journeys);
  } catch (err) {
    res.status(500).json({ message: "Error getting journeys" });
  }
});

// POST a new journey
router.post("/", async (req, res) => {
  try {
    const journey = new Journey(req.body);
    await journey.save();
    res.status(201).json(journey);
  } catch (err) {
    res.status(400).json({ message: "Error creating journey", error: err });
  }
});

module.exports = router;
