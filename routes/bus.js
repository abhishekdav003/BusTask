const express = require("express");
const router = express.Router();
const busController = require("../controllers/bus");
const bookingController = require("../controllers/booking");

router.get("/:id/bookings", bookingController.getBusBookings);

router.post("/", busController.addBus);
router.get("/available/:seats", busController.getAvailableBuses);

module.exports = router;
