const db = require("../utils/db");

const addBus = (req, res) => {
  const { busNumber, totalSeats, availableSeats } = req.body;

  const query =
    "INSERT INTO buses (busNumber, totalSeats, availableSeats) VALUES (?, ?, ?)";

  db.execute(query, [busNumber, totalSeats, availableSeats], (err) => {
    if (err) {
      return res.status(500).send(err.message);
    }

    res.status(201).send("Bus added successfully");
  });
};

const getAvailableBuses = (req, res) => {
  const seats = req.params.seats;

  const query = "SELECT * FROM buses WHERE availableSeats > ?";

  db.execute(query, [seats], (err, result) => {
    if (err) {
      return res.status(500).send(err.message);
    }

    res.status(200).json(result);
  });
};

module.exports = {
  addBus,
  getAvailableBuses,
};
