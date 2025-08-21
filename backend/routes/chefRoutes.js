
const express = require("express");
const router = express.Router();
const Chef = require("../models/Chef");

// Get all chefs
router.get("/", async (req, res) => {
  const chefs = await Chef.find();
  res.json(chefs);
});

// Add a chef
router.post("/", async (req, res) => {
  const newChef = new Chef(req.body);
  await newChef.save();
  res.json(newChef);
});

module.exports = router;
