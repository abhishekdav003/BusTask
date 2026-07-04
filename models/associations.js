const User = require("./User");
const Bus = require("./Bus");
const Booking = require("./Booking");

// User -> Booking
User.hasMany(Booking);
Booking.belongsTo(User);

// Bus -> Booking
Bus.hasMany(Booking);
Booking.belongsTo(Bus);

module.exports = {
  User,
  Bus,
  Booking,
};