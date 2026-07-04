const express = require("express");
const sequelize = require("./utils/db");

require("./models/User");
require("./models/Bus");
require("./models/Booking");
require("./models/Payment");
require("./models/associations");

const userRoutes = require("./routes/user");
const busRoutes = require("./routes/bus");
const bookingRoutes = require("./routes/booking");

const app = express();

app.use(express.json());

app.use("/users", userRoutes);
app.use("/buses", busRoutes);
app.use("/bookings", bookingRoutes);

sequelize
  .sync()
  .then(async () => {
    const User = require("./models/User");
    const Bus = require("./models/Bus");

    // Insert 3 Users
    await User.bulkCreate([
      { name: "Abhishek", email: "abhishek@gmail.com" },
      { name: "Rahul", email: "rahul@gmail.com" },
      { name: "Aman", email: "aman@gmail.com" },
    ]);

    // Insert 2 Buses
    await Bus.bulkCreate([
      {
        busNumber: "UP32AB1234",
        totalSeats: 50,
        availableSeats: 30,
      },
      {
        busNumber: "DL01XY5678",
        totalSeats: 40,
        availableSeats: 8,
      },
    ]);

    console.log("Sample data inserted");

    app.listen(3000, () => {
      console.log("Server running on port 3000");
    });
  })
  .catch(console.log);

// const express = require("express");
// const app = express();

// require("./utils/db");

// const userRoutes = require("./routes/user");
// const busRoutes = require("./routes/bus");

// app.use(express.json());

// app.use("/users", userRoutes);
// app.use("/buses", busRoutes);

// app.get("/", (req, res) => {
//   res.send("Server is running");
// });

// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });
