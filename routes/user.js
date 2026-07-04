const express = require("express");
const router = express.Router();
const userController = require("../controllers/user");
const bookingController = require("../controllers/booking");

router.get("/:id/bookings", bookingController.getUserBookings);

router.post("/", userController.addUser);
router.get("/", userController.getUsers);

module.exports = router;
