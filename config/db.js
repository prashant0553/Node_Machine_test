const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("nimap_machine_test", "root", "Warana@123", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
});



// Test the database connection
sequelize.authenticate()
  .then(() => {
    console.log(" MySQL Database Connected Successfully");
  })
  .catch((error) => {
    console.error(" Unable to connect to the database:", error.message);
  });

module.exports = sequelize;


