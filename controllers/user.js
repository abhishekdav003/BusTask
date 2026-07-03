const db = require("../utils/db");

const addUser = (req, res) => {
  const { name, email } = req.body;

  const query = "INSERT INTO users (name, email) VALUES (?, ?)";

  db.execute(query, [name, email], (err) => {
    if (err) {
      return res.status(500).send(err.message);
    }

    res.status(201).send("User added successfully");
  });
};

const getUsers = (req, res) => {
  const query = "SELECT * FROM users";

  db.execute(query, (err, result) => {
    if (err) {
      return res.status(500).send(err.message);
    }

    res.status(200).json(result);
  });
};

module.exports = {
  addUser,
  getUsers,
};
