const mysql = require("mysql");
const dbConfing = require("../config/db_config");
// Create a connection to the database
const connection = mysql.createConnection({
    host: dbConfing.HOST,
    user: dbConfing.USER,
    password: dbConfing.PASSWORD,
    database: dbConfing.DB,
 
});
// open the MySQL connection
connection.connect(error => {
    if (error) {
        console.error("Database connection failed:", error.message);
        return;
    }
    console.log("Successfully connected to the database.");
});
module.exports = connection;
