
const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

// Get all bookings
router.get("/", async (req, res) => {
  const bookings = await Booking.find().populate("chefId");
  res.json(bookings);
});

// Create booking
router.post("/", async (req, res) => {
  const newBooking = new Booking(req.body);
  await newBooking.save();
  res.json(newBooking);
});

module.exports = router;
