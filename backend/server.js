const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

let bookings = [];
let id = 1;

app.post("/api/book", (req, res) => {
  const { name, date } = req.body;
  const booking = { id: id++, name, date };
  bookings.push(booking);
  res.json(booking);
});

app.listen(5000, () => console.log("Server running on port 5000"));
