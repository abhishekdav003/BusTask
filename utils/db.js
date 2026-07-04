const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("busbooking", "root", "root", {
  host: "localhost",
  dialect: "mysql",
});

module.exports = sequelize;

// const mysql = require('mysql2')

// const connection = mysql.createConnection({
//   host: 'localhost',
//   user: 'root',
//   password: 'root',
//   database: 'busbooking'
// })

// connection.connect((err) => {
//   if (err) {
//     console.log(err)
//     connection.end()
//     return
//   }
//   console.log("db connected")

//   const busQuery = `create table if not exists buses(
//   id int auto_increment primary key,
//   busNumber varchar(50),
//   totalSeats int,
//   availableSeats int
//   )`

//   const userQuery = `create table if not exists users(
//   id int auto_increment primary key,
//   name varchar(255),
//   email varchar(255)
//   )`

//   connection.execute(busQuery, (err) => {
//     if (err) {
//       console.log(err)
//       connection.end()
//       return
//     }
//     console.log("Bus table created.")
//   })
//   connection.execute(userQuery, (err) => {
//     if (err) {
//       console.log(err)
//       connection.end()
//       return
//     }
//     console.log("User table created")
//   })
// })

// module.exports = connection
