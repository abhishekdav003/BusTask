const express = require("express");
const app = express();

require("./utils/db");

const userRoutes = require("./routes/user");
const busRoutes = require("./routes/bus");

app.use(express.json());

app.use("/users", userRoutes);
app.use("/buses", busRoutes);

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
