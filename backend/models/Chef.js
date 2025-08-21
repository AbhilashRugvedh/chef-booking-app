
const mongoose = require("mongoose");

const chefSchema = new mongoose.Schema({
  name: { type: String, required: true },
  cuisine: { type: String, required: true },
  location: { type: String, required: true },
  pricePerHour: { type: Number, required: true },
});

module.exports = mongoose.model("Chef", chefSchema);
