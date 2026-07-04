const Bus = require("../models/Bus");
const { Op } = require("sequelize");

const addBus = async (req, res) => {
  try {
    const bus = await Bus.create(req.body);
    res.status(201).json(bus);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getAvailableBuses = async (req, res) => {
  try {
    const buses = await Bus.findAll({
      where: {
        availableSeats: {
          [Op.gt]: req.params.seats,
        },
      },
    });

    res.json(buses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  addBus,
  getAvailableBuses,
};

// const db = require("../utils/db");

// const addBus = (req, res) => {
//   const { busNumber, totalSeats, availableSeats } = req.body;

//   const query =
//     "INSERT INTO buses (busNumber, totalSeats, availableSeats) VALUES (?, ?, ?)";

//   db.execute(query, [busNumber, totalSeats, availableSeats], (err) => {
//     if (err) {
//       return res.status(500).send(err.message);
//     }

//     res.status(201).send("Bus added successfully");
//   });
// };

// const getAvailableBuses = (req, res) => {
//   const seats = req.params.seats;

//   const query = "SELECT * FROM buses WHERE availableSeats > ?";

//   db.execute(query, [seats], (err, result) => {
//     if (err) {
//       return res.status(500).send(err.message);
//     }

//     res.status(200).json(result);
//   });
// };

// module.exports = {
//   addBus,
//   getAvailableBuses,
// };
