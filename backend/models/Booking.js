
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  chefId: { type: mongoose.Schema.Types.ObjectId, ref: "Chef", required: true },
  customerName: { type: String, required: true },
  date: { type: Date, required: true },
  hours: { type: Number, required: true },
});

module.exports = mongoose.model("Booking", bookingSchema);
